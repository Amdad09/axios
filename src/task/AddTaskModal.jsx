import { useState } from 'react';

const AddTaskModal = ({ onAddTask, onClose, taskToUpdate }) => {
    const [task, setTask] = useState(taskToUpdate ? {...taskToUpdate, tags: taskToUpdate.tags.join(', ')} : {
        title: '',
        description: '',
        tags: '',
        priority: '',
        isFav: false,
    });
    const isEditing = Boolean(taskToUpdate);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setTask((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const finalTask = {
            ...task,
            tags: task.tags
                .split(',')
                .map((t) => t.trim())
                .filter(Boolean),
        };

        onAddTask(finalTask);
    };

    return (
        <>
            <div
                className="absolute top-0 left-0 z-10 h-full w-full bg-black/40"
                onClick={onClose}
            ></div>

            <form
                onSubmit={handleSubmit}
                className="absolute top-1/4 left-1/4 z-10 mx-auto my-10 w-full max-w-185 rounded-xl border border-[#FEFBFB]/36 bg-[#191D26] p-9 max-md:px-4 lg:my-20 lg:p-11"
            >
                <h2 className="mb-9 text-center text-2xl font-bold text-white lg:mb-11 lg:text-[28px]">
                    {isEditing ? 'Update Task' : 'Add New Task'}
                </h2>

                <div className="space-y-9 text-white lg:space-y-10">
                    <div className="space-y-2 lg:space-y-3">
                        <label htmlFor="title">Title</label>
                        <input
                            className="block w-full rounded-md bg-[#2D323F] px-3 py-2.5"
                            type="text"
                            name="title"
                            id="title"
                            value={task.title}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="space-y-2 lg:space-y-3">
                        <label htmlFor="description">Description</label>
                        <textarea
                            className="block min-h-30 w-full rounded-md bg-[#2D323F] px-3 py-2.5 lg:min-h-45"
                            name="description"
                            id="description"
                            value={task.description}
                            onChange={handleChange}
                            required
                        ></textarea>
                    </div>

                    <div className="gap-x-4 max-md:space-y-9 md:grid md:grid-cols-2 lg:gap-x-10 xl:gap-x-20">
                        <div className="space-y-2 lg:space-y-3">
                            <label htmlFor="tags">Tags</label>
                            <input
                                className="block w-full rounded-md bg-[#2D323F] px-3 py-2.5"
                                type="text"
                                name="tags"
                                id="tags"
                                placeholder="e.g. urgent, work, home"
                                value={task.tags}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="space-y-2 lg:space-y-3">
                            <label htmlFor="priority">Priority</label>
                            <select
                                className="block w-full cursor-pointer rounded-md bg-[#2D323F] px-3 py-2.5"
                                name="priority"
                                id="priority"
                                value={task.priority}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Select Priority</option>
                                <option value="low">Low</option>
                                <option value="medium">Medium</option>
                                <option value="high">High</option>
                            </select>
                        </div>
                        {/* <div>
                            <label>
                                <input
                                    type="checkbox"
                                    name="isFav"
                                    checked={task.isFav}
                                    onChange={handleChange}
                                />
                                Add to favorites
                            </label>
                        </div> */}
                    </div>
                </div>

                <div className="mt-16 flex justify-center gap-4 lg:mt-20">
                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded px-4 py-2 text-white transition-all hover:opacity-80"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className="rounded bg-blue-600 px-4 py-2 text-white transition-all hover:opacity-80"
                    >
                        {isEditing ? 'Update Task' : 'Add New Task'}
                    </button>
                </div>
            </form>
        </>
    );
};

export default AddTaskModal;
