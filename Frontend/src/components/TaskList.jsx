import { useState } from "react";
import { ExternalLink, ImagePlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { uploadTaskAttachment } from "@/services/attachmentApi";

const TaskList =({ tasks, onEdit, onDelete, onAttachmentUploaded })=> {
    const [uploadingTaskId, setUploadingTaskId] = useState(null);
    const [uploadErrors, setUploadErrors] = useState({});

    const handleAttachmentChange = async (taskId, event) => {
        const file = event.target.files?.[0];
        if (!file) return;

        const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
        if (!allowedTypes.includes(file.type)) {
            setUploadErrors((current) => ({
                ...current,
                [taskId]: "Only JPEG, PNG, WEBP, and GIF images are allowed.",
            }));
            event.target.value = "";
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setUploadErrors((current) => ({
                ...current,
                [taskId]: "Image size must not exceed 5 MB.",
            }));
            event.target.value = "";
            return;
        }

        setUploadingTaskId(taskId);
        setUploadErrors((current) => ({ ...current, [taskId]: "" }));

        try {
            const attachment = await uploadTaskAttachment(taskId, file);
            onAttachmentUploaded(taskId, attachment);
        } catch (error) {
            setUploadErrors((current) => ({
                ...current,
                [taskId]: error.message || "Image upload failed. Please try again.",
            }));
        } finally {
            setUploadingTaskId(null);
            event.target.value = "";
        }
    };

    return (
        <div className="space-y-4">

            {tasks.length === 0 && (
                <p className="text-center text-gray-500">
                    No tasks found.
                </p>
            )}

            {tasks.map((task) => (

                <Card key={task._id}>
                    <CardContent className="p-4">

                        <div className="flex justify-between items-start gap-4">

                            <div className="space-y-2">

                                <h3 className="text-lg font-semibold">
                                    {task.title}
                                </h3>

                                <p className="text-sm text-gray-500">
                                    {task.description}
                                </p>

                                <div className="flex gap-2 text-sm">
                                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">
                                        {task.priority}
                                    </span>

                                    <span className="bg-green-100 text-green-800 px-2 py-1 rounded">
                                        {task.status}
                                    </span>
                                </div>

                                {task.attachments?.length > 0 && (
                                    <div className="space-y-2">
                                        <p className="text-sm font-medium">
                                            Attachments ({task.attachments.length})
                                        </p>
                                        <div className="flex flex-wrap gap-2">
                                            {task.attachments.map((attachment) => (
                                                <a
                                                    key={attachment._id || attachment.publicId}
                                                    href={attachment.url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm text-blue-700 hover:bg-blue-50"
                                                >
                                                    <ImagePlus size={14} />
                                                    <span className="max-w-40 truncate">
                                                        {attachment.originalName}
                                                    </span>
                                                    <ExternalLink size={12} />
                                                </a>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                <div>
                                    <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border px-3 py-2 text-sm hover:bg-gray-50">
                                        <ImagePlus size={15} />
                                        {uploadingTaskId === task._id ? "Uploading..." : "Add image"}
                                        <input
                                            type="file"
                                            accept="image/jpeg,image/png,image/webp,image/gif"
                                            className="sr-only"
                                            disabled={uploadingTaskId !== null}
                                            onChange={(event) => handleAttachmentChange(task._id, event)}
                                        />
                                    </label>
                                    <p className="mt-1 text-xs text-gray-500">
                                        JPEG, PNG, WEBP, or GIF · Maximum 5 MB
                                    </p>
                                    {uploadErrors[task._id] && (
                                        <p role="alert" className="mt-1 text-sm text-red-600">
                                            {uploadErrors[task._id]}
                                        </p>
                                    )}
                                </div>

                            </div>

                            <div className="flex gap-2">

                                <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => onEdit(task)}
                                >
                                    Edit
                                </Button>

                                <Button
                                    size="sm"
                                    variant="destructive"
                                    onClick={() => onDelete(task._id)}
                                >
                                    Delete
                                </Button>

                            </div>

                        </div>

                    </CardContent>
                </Card>

            ))}

        </div>
    );
}

export default TaskList;