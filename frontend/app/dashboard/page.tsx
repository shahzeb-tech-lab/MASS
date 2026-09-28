import DashboardHeader from "@/components/dashboard/DashboardHeader";
import DailyBriefing from "@/components/dashboard/DailyBriefing";
import OverviewStats from "@/components/dashboard/OverviewStats";
import TodaySchedule from "@/components/dashboard/TodaySchedule";
import PriorityInbox from "@/components/dashboard/PriorityInbox";
import PendingTasks from "@/components/dashboard/PendingTasks";
import ActiveAutomations from "@/components/dashboard/ActiveAutomations";
import RagContext from "@/components/dashboard/RagContext";
import RecentAiActions from "@/components/dashboard/RecentAiActions";
import DashboardNotifications from "@/components/dashboard/DashboardNotifications";

import styles from "@/components/dashboard/Dashboard.module.css";

export default function DashboardPage() {
  return (
    <section className={styles.dashboard}>
      <DashboardHeader />

      <DailyBriefing />

      <OverviewStats />

      <div className={styles.primaryGrid}>
        <TodaySchedule />
        <PriorityInbox />
      </div>

      <div className={styles.secondaryGrid}>
        <PendingTasks />
        <ActiveAutomations />
      </div>

      <div className={styles.aiGrid}>
        <RagContext />
        <RecentAiActions />
      </div>

      <DashboardNotifications />
    </section>
  );
}