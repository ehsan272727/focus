import { TaskOverview } from "@/components";
import { auth } from "@/lib/auth";

export default async function Home() {
  const session = await auth();

  if (!session?.user?.id) {
    return <div>Please sign in</div>;
  }

  return (
    <div className="">
      <TaskOverview userId={session?.user?.id} />
    </div>
  );
}
