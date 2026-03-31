// import { useRef, useState } from "react";

// Компонент формы тренировки
function TrainingForm({ onSubmit }) {

    const handleSubmit = (e) => {
        e.preventDefault();

        // Получаем значения из полей формы
        const dateInput = e.target.elements.date;
        const distanceInput = e.target.elements.distance;

        const dateValue = dateInput.value.trim();
        const distanceValue = parseFloat(distanceInput.value);

        // Проверка на валидность данных перед отправкой
        if (dateValue && !isNaN(distanceValue) && distanceValue > 0) {
            onSubmit({ date: dateValue, distance: distanceValue });

            // Очищаем поля формы после успешной отправки
            dateInput.value = "";
            distanceInput.value = "";
        }
    };

    return (
        <div className="form-container">
            <form id="trainingForm" onSubmit={handleSubmit}>
                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="date">Дата (ДД.ММ.ГГ)</label>
                        <input
                            type="text"
                            id="date"
                            name="date"
                            placeholder="20.07.2025"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="distance">Пройдено км</label>
                        <input
                            type="number"
                            id="distance"
                            name="distance"
                            placeholder="5.7"
                            step="0.1"
                            min="0"
                            required
                        />
                    </div>

                    <button type="submit" className="submit-btn">
                        OK
                    </button>
                </div>
            </form>
        </div>
    );
}

export default TrainingForm;