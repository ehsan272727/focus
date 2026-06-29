import { auth } from "@/lib/auth";
import { TasksClient } from "./taskClient";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { getTasks } from "@/app/actions/task";

export default async function Tasks() {
  const session = await auth();

  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["tasks"],
    queryFn: getTasks,
  });

  if (session) {
    return (
      <HydrationBoundary state={dehydrate(queryClient)}>
        <TasksClient />
      </HydrationBoundary>
    );
  }
}
