// import React from "react";

function TrainingTable({ activities, onDelete }) {
    
    return (        
        
        <div className="data-table">
            <div className="table-header">
                <div className="col-date">Дата (ДД.ММ.ГГ)</div>
                <div className="col-distance">Пройдено км</div>
                <div className="col-actions">Действия</div>
            </div>

            <div className="table-body" id="tableBody">

                {activities.length === 0 ? (
                    <div className="empty-state">Нет данных о тренировках</div>
                ) : (
                    activities.map((activity) => (
                        <div key={activity.date} className="table-row">
                            <div className="col-date">{activity.date}</div>
                            <div className="col-distance">{activity.distance}</div>
                            <div className="col-actions">
                                {/* Кнопка "Редактировать" оставлена для соответствия макету, но не реализована */}
                                <button className="action-btn edit-btn" title="Редактировать">✎</button>
                                {/* Кнопка удаления, которая вызывает функцию из родителя */}
                                <button
                                    className="action-btn delete-btn"
                                    title="Удалить"
                                    onClick={() => onDelete(activity.date)}
                                >
                                    ✕
                                </button>
                            </div>
                        </div>
                    ))
                )}                
                
            </div>
        </div>
    );
};

export default TrainingTable;