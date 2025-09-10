import Sidebar from "../components/Sidebar";
import Kanban from "../components/Kanban";

export default function Home() {
  return (
    <div className="flex flex-row">
      <Sidebar />
      <Kanban />
    </div>
  );
}
