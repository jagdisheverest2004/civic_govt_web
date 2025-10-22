// src/components/IssueKanban.js
import React, { useEffect, useState } from "react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import "../styles/IssueKanban.css";

const COLUMNS = ["Pending", "In Progress", "Resolved"];

export default function IssueKanban({ issues = [], onUpdateStatus = () => { }, onSelect = () => { } }) {
    const [columns, setColumns] = useState({});

    useEffect(() => {
        const cols = {};
        COLUMNS.forEach((col) => {
            cols[col] = issues.filter((i) => (i.status || "Pending") === col);
        });
        setColumns(cols);
    }, [issues]);

    function onDragEnd(result) {
        const { source, destination } = result;
        if (!destination) return;

        const sourceCol = source.droppableId;
        const destCol = destination.droppableId;

        if (sourceCol === destCol) {
            const items = Array.from(columns[sourceCol]);
            const [moved] = items.splice(source.index, 1);
            items.splice(destination.index, 0, moved);
            setColumns((prev) => ({ ...prev, [sourceCol]: items }));
            return;
        }

        const srcItems = Array.from(columns[sourceCol] || []);
        const dstItems = Array.from(columns[destCol] || []);
        const [moved] = srcItems.splice(source.index, 1);
        moved.status = destCol;
        dstItems.splice(destination.index, 0, moved);

        setColumns((prev) => ({
            ...prev,
            [sourceCol]: srcItems,
            [destCol]: dstItems,
        }));

        // Optimistic update
        onUpdateStatus(moved.id, destCol);
    }

    return (
        <div className="kanban-board">
            <DragDropContext onDragEnd={onDragEnd}>
                {COLUMNS.map((col) => (
                    <Droppable droppableId={col} key={col}>
                        {(provided) => (
                            <div className="kanban-column" ref={provided.innerRef} {...provided.droppableProps}>
                                <div className="kanban-header">
                                    {col} <span className="small">({(columns[col] || []).length})</span>
                                </div>
                                <div className="kanban-list">
                                    {(columns[col] || []).map((issue, index) => (
                                        <Draggable key={issue.id} draggableId={String(issue.id)} index={index}>
                                            {(prov) => (
                                                <div
                                                    className="kanban-card"
                                                    ref={prov.innerRef}
                                                    {...prov.draggableProps}
                                                    {...prov.dragHandleProps}
                                                    onClick={() => onSelect(issue)}
                                                >
                                                    <div className="card-title">{issue.title || issue.description}</div>
                                                    <div className="card-meta small">
                                                        {issue.community || "-"} • {issue.priority || "N/A"}
                                                    </div>
                                                </div>
                                            )}
                                        </Draggable>
                                    ))}
                                    {provided.placeholder}
                                </div>
                            </div>
                        )}
                    </Droppable>
                ))}
            </DragDropContext>
        </div>
    );
}
