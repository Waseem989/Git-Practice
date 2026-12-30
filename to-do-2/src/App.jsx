import Sidebar from "./components/Sidebar";
import { useState } from "react";
import { FaTasks } from "react-icons/fa";
import { MdOutlineAddTask } from "react-icons/md";
import { LuAlarmClockPlus } from "react-icons/lu";
import TodayTask from './components/TodayTask';
import Upcoming from './components/Upcoming';
import Alltask from './components/Alltask';
function App() {
const navigationItems = [
  { icon: <FaTasks/>, label: 'Today tasks',component: <TodayTask/> },
  { icon: <LuAlarmClockPlus/> , label: 'Upcoming task', component: <Upcoming/>  },
  { icon: <MdOutlineAddTask/>, label: 'All task', component: <Alltask/> },
]
 const [activeItem, setActiveItem] = useState('Today tasks')
  const activeNavigationItem = navigationItems.find((item) => item.label === activeItem);

  return (
    <>
      <div className="flex min-h-screen w-full ">
        <div className="w-64 shrink-0">
          <Sidebar
            navigationItems={navigationItems}
            activeItem={activeItem}
            setActiveItem={setActiveItem}
          />
        </div>
        <div className="min-w-0 flex-1 p-8">
          {activeNavigationItem?.component}
        </div>
      </div>
    </>
  );
}

export default App;
