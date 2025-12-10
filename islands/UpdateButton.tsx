import { useSignal } from "@preact/signals";

export default function UpdateButton() {
  const loading = useSignal(false);
  const message = useSignal("");

  const handleUpdate = async () => {
    loading.value = true;
    message.value = "";

    try {
      const response = await fetch("/api/update", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          value: `Updated at ${new Date().toLocaleTimeString()}`,
        }),
      });

      const data = await response.json();

      if (data.success) {
        message.value = `Successfully updated to: ${data.value}`;
        // Reload the page to see the updated value
        setTimeout(() => {
          window.location.reload();
        }, 1000);
      } else {
        message.value = "Update failed";
      }
    } catch (error) {
      message.value = `Error: ${error.message}`;
    } finally {
      loading.value = false;
    }
  };

  return (
    <div class="flex flex-col items-center gap-2 mt-4">
      <button
        onClick={handleUpdate}
        disabled={loading.value}
        class="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:bg-gray-400"
      >
        {loading.value ? "Updating..." : "Update Shared Value"}
      </button>
      {message.value && <p class="text-sm text-gray-600">{message.value}</p>}
    </div>
  );
}
