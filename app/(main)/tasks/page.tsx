import { TaskItem } from "@/components/task/taskItem";
import { prisma } from "@/lib/prisma";

export default async function Tasks() {
  const tasks = await prisma.task.findMany();

  return (
    <div>
      <h1 className="font-bold mb-3">Tasks</h1>
      <div>
        <ol>
          {tasks.map((task) => {
            return (
              <li key={task.id}>
                <TaskItem task={task} />
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
