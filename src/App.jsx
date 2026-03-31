import { useState } from "react";
import TrainingForm from "./components/TrainingForm";
import TrainingTable from "./components/TrainingTable";
import "./App.css"; // Подключаем стили
import my_activities from "./data/data"


function App() {

  const [activities, setActivities] = useState(my_activities);

  function updateActivities(currentActivities, newActivity) {
    const { date, distance } = newActivity;
    const newDistance = parseFloat(distance).toFixed(1);

    // Находим индекс существующей записи с такой же датой
    const existingIndex = currentActivities.findIndex(item => item.date === date);

    if (existingIndex !== -1) {
      // Если дата найдена, обновляем расстояние
      return currentActivities.map((item, index) => {
        if (index === existingIndex) {
          const totalKm = (parseFloat(item.distance) + parseFloat(newDistance)).toFixed(1);
          return {
            ...item,
            distance: totalKm,
          };
        }
        return item;
      });
    }

    // Если даты нет, добавляем новую запись и сортируем
    const newArray = [...currentActivities, { date, distance: newDistance }];

    // Сортируем по дате (от старой к новой)
    return newArray.sort((a, b) => {
      const [dayA, monthA, yearA] = a.date.split(".").map(Number);
      const [dayB, monthB, yearB] = b.date.split(".").map(Number);
      return new Date(yearA, monthA - 1, dayA) - new Date(yearB, monthB - 1, dayB);
    });
  }

  const handleAddActivity = (newActivity) => {
    // Вместо сложной логики внутри setActivities просто вызываем нашу функцию
    const newState = updateActivities(activities, newActivity);
    setActivities(newState);
  };

  // Функция для удаления тренировки по дате
  const handleDeleteActivity = (dateToDelete) => {
    const filteredActivities = activities.filter((item) => item.date !== dateToDelete);
    setActivities(filteredActivities);
  };


  return (
    <div className="container">
      {/* Компонент формы */}
      <TrainingForm onSubmit={handleAddActivity} />

      {/* Компонент таблицы */}
      <TrainingTable activities={activities} onDelete={handleDeleteActivity} />
    </div>
  );
}

export default App;