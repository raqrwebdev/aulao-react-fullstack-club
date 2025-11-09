// Tailwind: Funciona igual ao Bootstrap
// Lucide: Funciona igual ao Font Awesome
// UUID; Gera IDs aleatórios.
// React Router Dom: biblioteca do React que gerencia rotas em React.

import { useEffect, useState } from "react";

import AddTask from "./components/AddTask";
import Tasks from "./components/Tasks";
import { v4 } from "uuid";
import Title from "./components/Title";

function App() {
    const [tasks, setTasks] = useState(
        JSON.parse(localStorage.getItem("tasks")) || []
    );

    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }, [tasks]);

    useEffect(() => {
        async function fetchTasks() {
            // Chamando a API
            const response = await fetch(
                "https://jsonplaceholder.typicode.com/todos?_limit=10",
                { method: "GET" }
            );

            // Pegar os dados que ela retorna
            const data = await response.json();
            // Armazenar (persistir) esses dados no State
            setTasks(data);
        }

        //  Se quiser, vc pode chamar uma API para retornar os dados.
        // fetchTasks();
    }, []);

    function onAddTaskSubmit(title, description) {
        const newTask = {
            id: v4(),
            title: title,
            description: description,
            isCompleted: false,
        };

        setTasks([...tasks, newTask]);
    }

    function onTaskClick(taskId) {
        const newTasks = tasks.map((task) => {
            // Atualizando a tarefa.
            if (task.id === taskId) {
                return { ...task, isCompleted: !task.isCompleted };
            }

            // Não preciso atualizar a tarefa
            return task;
        });

        setTasks(newTasks);
    }

    function onDeleteTaskClick(taskId) {
        const newTasks = tasks.filter((task) => task.id != taskId);
        setTasks(newTasks);
    }

    return (
        <div className="w-screen h-screen bg-slate-500 flex justify-center p-6">
            <div className="w-[500px] space-y-4">
                <Title>Gerenciador de Tarefas</Title>
                <AddTask onAddTaskSubmit={onAddTaskSubmit} />
                <Tasks
                    tasks={tasks}
                    onTaskClick={onTaskClick}
                    onDeleteTaskClick={onDeleteTaskClick}
                />
            </div>
        </div>
    );
}

export default App;
