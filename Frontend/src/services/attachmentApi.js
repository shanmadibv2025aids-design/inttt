import API from "@/services/api"

export const uploadTaskAttachment = async (taskId, file) => {
  const formData = new FormData()
  formData.append("file", file)

  try {
    const response = await API.post(
      `/tasks/${taskId}/attachments`,
      formData,
    )

    return response.data.data.attachment
  } catch (error) {
    const message = error.response?.data?.message
    throw new Error(
      message || error.message || "Image upload failed.",
      { cause: error },
    )
  }
}
