import { useState } from 'react';
import AddTaskModal from './AddTaskModal';
import SearchTask from './SearchTask';
import TaskActions from './TaskActions';
import TaskList from './TaskList';
const defaultTask = {
    id: crypto.randomUUID(),
    title: 'The first task',
    description: 'I love js so .......',
    tags: ['js', 'ts'],
    priority: 'high',
    isFav: true,
};
const TaskBoard = () => {
    const [tasks, setTasks] = useState([defaultTask]);
    const [openModal, setOpenModal] = useState(false);
    const [taskToUpdate, setTaskToUpdate] = useState(null);

    const handleAddTask = (task) => {
        if (taskToUpdate) {
            setTasks((prev) => prev.map((t) => (t.id === task.id ? task : t)));
        } else {
            setTasks((prev) => [...prev, { ...task, id: crypto.randomUUID() }]);
        }
        setOpenModal(false);
        setTaskToUpdate(null);
    };

    const handleEditTask = (task) => {
        setTaskToUpdate(task);
        setOpenModal(true);
    };

    const handleDeleteTask = (id) => {
        setTasks((prevs) => prevs.filter((task) => task.id !== id));
    };

    const handleDeleteAllTask = () => {
        setTasks([]);
    };
    return (
        <section className="mb-20" id="tasks">
            <div className="container">
                {openModal && (
                    <AddTaskModal
                        onClose={() => {
                            setOpenModal(false);
                            setTaskToUpdate(null);
                        }}
                        onAddTask={handleAddTask}
                        taskToUpdate={taskToUpdate}
                    />
                )}
                <SearchTask />
                <div className="rounded-xl border border-[rgba(206,206,206,0.12)] bg-[#1D212B] px-6 py-8 md:px-9 md:py-16">
                    <TaskActions onAddTask={() => setOpenModal(true)} onDeleteAll={ handleDeleteAllTask} />
                    <TaskList
                        tasks={tasks}
                        onEditTask={handleEditTask}
                        onDleteTask={handleDeleteTask}
                    />
                </div>
            </div>
        </section>
    );
};

export default TaskBoard;
