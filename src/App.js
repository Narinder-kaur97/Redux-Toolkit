import AddTask from "./components/AddTask";
import FilterTask from "./components/FilterTask";
import TaskList from "./components/TaskList";


function App() {
  return (
    <div>
    <h1>Task Maneger</h1>  
       <AddTask />
       <FilterTask />
      <TaskList />

    </div>
  );
}

export default App;
