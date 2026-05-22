import prisma from "@/lib/prisma";

export default async function Tasks() {
  const tasks = await prisma.task.findMany();

  return (
    <div>
      <h1>Tasks</h1>
      <div>
        <ol>
          {tasks.map((task) => {
            return <li key={task.id}>Title: {task.title}</li>;
          })}
        </ol>
      </div>
    </div>
  );
}
