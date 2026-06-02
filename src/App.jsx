import { useState } from "react";
import { BASE_CSS } from "./theme";
import Hero from "./pages/Hero";
import Onboarding from "./pages/Onboarding";
import PlanDashboard from "./pages/PlanDashboard";

const PAGE = { HERO:"hero", ONBOARDING:"onboarding", PLAN:"plan" };

export default function App() {
  const [page, setPage]               = useState(PAGE.HERO);
  const [initialGoal, setInitialGoal] = useState(null);
  const [userData, setUserData]       = useState(null);

  const handleStart = () => { setInitialGoal(null); setPage(PAGE.ONBOARDING); };

  const handleStartWithGoal = (goalId) => {
    setInitialGoal(goalId);
    if (goalId === "rehab") {
      setUserData({ goal:"rehab", rehabArea:"腰椎 / 下背",
        metrics:{ age:"32", gender:"男性", height:"175", weight:"75", activity:"久坐" },
        conditions:["椎间盘突出"], files:[], selfDesc:"这是一个示例方案。" });
      setPage(PAGE.PLAN);
    } else { setPage(PAGE.ONBOARDING); }
  };

  const handleOnboardingComplete = (data) => { setUserData(data); setPage(PAGE.PLAN); };
  const handleReset = () => { setPage(PAGE.HERO); setUserData(null); setInitialGoal(null); };

  return (
    <>
      <style>{BASE_CSS}</style>
      {page === PAGE.HERO && <Hero onStart={handleStart} onStartWithGoal={handleStartWithGoal} />}
      {page === PAGE.ONBOARDING && <Onboarding initialGoal={initialGoal} onComplete={handleOnboardingComplete} onBack={handleReset} />}
      {page === PAGE.PLAN && userData && <PlanDashboard userData={userData} onReset={handleReset} />}
    </>
  );
}