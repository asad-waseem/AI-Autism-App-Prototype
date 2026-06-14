import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, Camera, Watch, Bluetooth, Wifi, CheckCircle2, XCircle, Loader2, Smartphone, Radio, RefreshCw, ChevronRight, Scan, Shield, Activity } from "lucide-react";
import { Button } from "@/src/components/ui/Button";

type DeviceStatus = "pending" | "scanning" | "success" | "error";

export default function DeviceSetupPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const level = searchParams.get("level") || "1";
  const name = searchParams.get("name") || "";
  const [step, setStep] = useState(1);
  const [cameraStatus, setCameraStatus] = useState<DeviceStatus>("pending");
  const [wristbandStatus, setWristbandStatus] = useState<DeviceStatus>("pending");

  useEffect(() => {
    if (step === 1 && cameraStatus === "pending") {
      setCameraStatus("scanning");
      const t = setTimeout(() => setCameraStatus("success"), 2000);
      return () => clearTimeout(t);
    }
    if (step === 2 && wristbandStatus === "pending") {
      setWristbandStatus("scanning");
      const t = setTimeout(() => setWristbandStatus("success"), 2500);
      return () => clearTimeout(t);
    }
  }, [step, cameraStatus, wristbandStatus]);

  const handleFinish = () => {
    navigate(`/dashboard?level=${level}&name=${encodeURIComponent(name)}`);
  };

  const handleBack = () => {
    if (step > 1) { setStep(step - 1); }
    else { navigate(-1); }
  };

  const statusIcon = (status: DeviceStatus) => {
    if (status === "scanning") return <Loader2 className="w-5 h-5 text-blue-500 animate-spin" />;
    if (status === "success") return <CheckCircle2 className="w-5 h-5 text-emerald-500" />;
    if (status === "error") return <XCircle className="w-5 h-5 text-rose-500" />;
    return <div className="w-5 h-5 rounded-full border-2 border-slate-300" />;
  };

  return (
    <div className="w-full h-full flex flex-col bg-slate-50 overflow-hidden">
      <div className="w-full pt-12 pb-4 px-6 bg-white shrink-0 relative z-10 sticky top-0 border-b border-slate-200">
        <div className="flex items-center justify-between mb-6">
          <button onClick={handleBack} className="w-10 h-10 border border-slate-200 rounded-xl flex items-center justify-center text-slate-700 bg-white shadow-sm hover:bg-slate-50 transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="text-center absolute left-0 right-0 pointer-events-none">
            <h2 className="text-xl font-bold tracking-tight text-slate-900">Device Setup</h2>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Step {step} of 2</p>
          </div>
          <div className="w-10" />
        </div>
        <div className="w-full flex items-center justify-between px-4 relative max-w-sm mx-auto">
          <div className="absolute left-8 right-8 top-1/2 -translate-y-1/2 h-px bg-slate-200 -z-10"></div>
          {[1, 2].map((s) => (
            <div
              key={s}
              className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold transition-all ${
                s === step
                  ? "bg-blue-600 text-white shadow-sm ring-2 ring-blue-100 ring-offset-2 scale-110"
                  : s < step || (s === 2 && (cameraStatus === "success" || wristbandStatus === "success"))
                    ? "bg-emerald-500 text-white"
                    : "bg-white border border-slate-200 text-slate-400"
              }`}
            >
              {s < step || (s === 2 && cameraStatus === "success") ? <CheckCircle2 className="w-3 h-3" /> : s}
            </div>
          ))}
        </div>
        <p className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-2">
          {step === 1 ? "Camera Connection" : "Wristband Connection"}
        </p>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-6 flex flex-col gap-5 hide-scrollbar pb-32">
        {(step === 1 || (step === 2 && true)) && (
          <div className={`bg-gradient-to-br ${step === 1 ? "from-blue-50" : "from-indigo-50"} to-slate-50 rounded-3xl p-6 border border-slate-200 relative overflow-hidden shadow-sm`}>
            <div className={`absolute right-0 top-0 bottom-0 w-32 ${step === 1 ? "bg-blue-100/50" : "bg-indigo-100/50"} blur-3xl rounded-full`}></div>
            <div className="flex items-center gap-4 relative z-10">
              <div className={`w-14 h-14 rounded-2xl bg-white border border-slate-100 shadow-sm flex items-center justify-center ${step === 1 ? "text-blue-600" : "text-indigo-600"}`}>
                {step === 1 ? <Camera className="w-7 h-7" /> : <Watch className="w-7 h-7" />}
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-slate-900 text-base">
                  {step === 1 ? "Connect Cloud Camera" : "Pair MPU6050 Wristband"}
                </h3>
                <p className="text-xs text-slate-500 font-medium mt-0.5">
                  {step === 1
                    ? "Enable vision analysis for real-time monitoring"
                    : "Track motion, heart rate, and activity data"}
                </p>
              </div>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm flex flex-col items-center text-center">
            {cameraStatus === "scanning" && (
              <>
                <div className="w-20 h-20 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center mb-5 animate-pulse">
                  <Scan className="w-8 h-8 text-blue-500" />
                </div>
                <h3 className="font-bold text-slate-800 text-lg mb-1">Searching for Camera...</h3>
                <p className="text-sm text-slate-500 font-medium">Make sure your camera is powered on</p>
                <div className="flex items-center gap-3 mt-6 w-full max-w-[280px] bg-slate-50 rounded-2xl p-4 border border-slate-100">
                  <Bluetooth className="w-5 h-5 text-blue-500 animate-pulse" />
                  <div className="flex-1 text-left">
                    <p className="text-xs font-bold text-slate-700">Scanning via Bluetooth</p>
                    <div className="h-1.5 bg-slate-200 rounded-full mt-1.5 overflow-hidden">
                      <div className="h-full bg-blue-500 rounded-full animate-pulse" style={{ width: "60%" }}></div>
                    </div>
                  </div>
                </div>
                <button className="mt-6 text-xs font-bold text-slate-400 flex items-center gap-1.5 hover:text-blue-600 transition-colors">
                  <RefreshCw className="w-3.5 h-3.5" /> Scan Again
                </button>
              </>
            )}
            {cameraStatus === "success" && (
              <>
                <div className="w-20 h-20 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center mb-5">
                  <CheckCircle2 className="w-10 h-10 text-emerald-500" />
                </div>
                <h3 className="font-bold text-slate-800 text-lg mb-1">Camera Connected!</h3>
                <p className="text-sm text-slate-500 font-medium">Cloud Camera - Living Room</p>
                <div className="flex items-center gap-4 mt-5 w-full max-w-[300px] bg-emerald-50 rounded-2xl p-3 border border-emerald-100">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-700">
                    <Wifi className="w-3.5 h-3.5" /> Excellent Signal
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-700">
                    <Shield className="w-3.5 h-3.5" /> Vision AI Ready
                  </div>
                </div>
                <Button
                  className="w-full h-12 rounded-2xl bg-gradient-to-r from-blue-600 to-blue-500 shadow-lg shadow-blue-600/25 text-sm font-bold mt-6"
                  onClick={() => setStep(2)}
                >
                  Continue to Wristband <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </>
            )}
          </div>
        )}

        {step === 2 && (
          <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm flex flex-col items-center text-center">
            {wristbandStatus === "scanning" && (
              <>
                <div className="w-20 h-20 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center mb-5 animate-pulse">
                  <Watch className="w-8 h-8 text-indigo-500" />
                </div>
                <h3 className="font-bold text-slate-800 text-lg mb-1">Pairing Wristband...</h3>
                <p className="text-sm text-slate-500 font-medium">Hold the wristband close to your phone</p>
                <div className="flex items-center gap-3 mt-6 w-full max-w-[280px] bg-slate-50 rounded-2xl p-4 border border-slate-100">
                  <Bluetooth className="w-5 h-5 text-indigo-500 animate-pulse" />
                  <div className="flex-1 text-left">
                    <p className="text-xs font-bold text-slate-700">Establishing connection</p>
                    <div className="h-1.5 bg-slate-200 rounded-full mt-1.5 overflow-hidden">
                      <div className="h-full bg-indigo-500 rounded-full animate-pulse" style={{ width: "45%" }}></div>
                    </div>
                  </div>
                </div>
                <button className="mt-6 text-xs font-bold text-slate-400 flex items-center gap-1.5 hover:text-indigo-600 transition-colors">
                  <RefreshCw className="w-3.5 h-3.5" /> Scan Again
                </button>
              </>
            )}
            {wristbandStatus === "success" && (
              <>
                <div className="w-20 h-20 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center mb-5">
                  <CheckCircle2 className="w-10 h-10 text-emerald-500" />
                </div>
                <h3 className="font-bold text-slate-800 text-lg mb-1">Wristband Paired!</h3>
                <p className="text-sm text-slate-500 font-medium">MPU6050 Wristband • FW v2.4.1</p>
                <div className="flex items-center gap-4 mt-5 w-full max-w-[300px] bg-emerald-50 rounded-2xl p-3 border border-emerald-100">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-700">
                    <Activity className="w-3.5 h-3.5" /> Motion Tracking
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-700">
                    <Radio className="w-3.5 h-3.5" /> Signal Strong
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {(step === 2 && (wristbandStatus === "success" || wristbandStatus === "error")) && (
          <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm">
            <h3 className="font-bold text-slate-800 text-sm mb-4">Setup Summary</h3>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-emerald-50 border border-emerald-100">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600">
                  <Camera className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="text-xs font-bold text-slate-800">Cloud Camera</p>
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  </div>
                  <p className="text-[10px] text-emerald-700 font-medium">Connected • Vision AI Ready</p>
                </div>
              </div>
              <div className={`flex items-center gap-3 p-3 rounded-xl border ${wristbandStatus === "success" ? "bg-emerald-50 border-emerald-100" : "bg-rose-50 border-rose-100"}`}>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${wristbandStatus === "success" ? "bg-emerald-100 text-emerald-600" : "bg-rose-100 text-rose-600"}`}>
                  <Watch className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="text-xs font-bold text-slate-800">MPU6050 Wristband</p>
                    {wristbandStatus === "success" ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <XCircle className="w-4 h-4 text-rose-500" />}
                  </div>
                  <p className={`text-[10px] font-medium ${wristbandStatus === "success" ? "text-emerald-700" : "text-rose-700"}`}>
                    {wristbandStatus === "success" ? "Paired • Motion Tracking" : "Connection failed • Tap to retry"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="absolute bottom-0 w-full p-6 bg-white border-t border-slate-200 shadow-[0_-4px_24px_rgba(0,0,0,0.02)] z-20">
        <Button
          size="lg"
          disabled={!(cameraStatus === "success" && (wristbandStatus === "success"))}
          className={`w-full h-14 rounded-2xl shadow-lg text-base font-bold ${
            cameraStatus === "success" && wristbandStatus === "success"
              ? "bg-gradient-to-r from-blue-600 to-blue-500 shadow-blue-600/25 hover:shadow-blue-600/40"
              : "bg-slate-300 cursor-not-allowed"
          }`}
          onClick={handleFinish}
        >
          Go to Dashboard <ArrowLeft className="w-5 h-5 rotate-180 ml-2" />
        </Button>
        <button
          onClick={() => navigate(`/dashboard?level=${level}&name=${encodeURIComponent(name)}`)}
          className="w-full mt-3 text-xs font-bold text-slate-400 hover:text-blue-600 transition-colors text-center"
        >
          Skip for now — I'll set up later
        </button>
      </div>
    </div>
  );
}
