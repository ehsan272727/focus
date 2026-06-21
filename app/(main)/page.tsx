import { TaskOverview } from "@/components";
import { HabitOverview } from "@/components/overview/habitOverview";
import { auth } from "@/lib/auth";

export default async function Home() {
  const session = await auth();

  if (!session?.user?.id) {
    return <div>Please sign in</div>;
  }

  return (
    <div className="container mx-auto flex flex-col gap-4 md:flex-row md:justify-evenly">
      <TaskOverview userId={session?.user?.id} />
      <HabitOverview userId={session?.user?.id} />
    </div>
  );
}
