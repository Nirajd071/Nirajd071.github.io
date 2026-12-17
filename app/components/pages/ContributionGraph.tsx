"use client";
import { useTheme } from "next-themes";
import GitHubCalendar from "react-github-calendar";
import { github } from "@/app/data/contribution-graph-theme";
import { useState, useEffect } from "react";
import YearButton from "@/app/components/shared/YearButton";
import { getGitHubYears } from "@/app/utils/calculate-years";
import { profile } from "@/app/data/portfolio";

export default function ContributionGraph() {
  const [calendarYear, setCalendarYear] = useState<number | undefined>(
    undefined
  );
  const { theme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  const scheme =
    theme === "light" ? "light" : theme === "dark" ? "dark" : systemTheme;

  useEffect(() => {
    setMounted(true);
  }, []);

  const today = new Date().getFullYear();
  const years = getGitHubYears(profile.githubJoinYear);

  return (
    <div className="flex xl:flex-row flex-col gap-4">
      <div className="dark:bg-primary-bg bg-secondary-bg border dark:border-zinc-800 border-zinc-200 p-6 sm:p-8 rounded-lg max-w-full overflow-x-auto">
        {mounted ? (
          <GitHubCalendar
            username={profile.githubUsername}
            theme={github}
            colorScheme={scheme === "light" ? "light" : "dark"}
            blockSize={13}
            year={calendarYear}
          />
        ) : (
          <div className="h-[150px] w-full min-w-[600px] animate-pulse rounded-md dark:bg-zinc-800/50 bg-zinc-200/60" />
        )}
      </div>
      <div className="flex justify-start xl:flex-col flex-row flex-wrap gap-2">
        {years.slice(0, 5).map((year) => (
          <YearButton
            key={year}
            year={year}
            currentYear={calendarYear ?? today}
            onClick={() =>
              setCalendarYear(year === calendarYear ? undefined : year)
            }
          />
        ))}
      </div>
    </div>
  );
}
