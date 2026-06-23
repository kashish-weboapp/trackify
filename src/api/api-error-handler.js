export const apiErrorHandler = (error) => {
  if (!error) return "Something went wrong, please try again.";

  if (typeof error === "string") return error;

  const data = error?.response?.data || error;

  const formatKey = (key) => {
    if (!key) return "";
    return (
      key.charAt(0).toUpperCase() +
      key.slice(1).replace(/_/g, " ").toLowerCase()
    );
  };

  const extractMessage = (obj) => {
    if (typeof obj === "string") return obj;

    if (Array.isArray(obj)) {
      for (const item of obj) {
        const message = extractMessage(item);
        if (message) return message;
      }
    }

    if (typeof obj === "object" && obj !== null) {
      const standardKeys = [

        "error",
        "message",
        "non_field_errors",
        "msg",
        "detail",
      ];
      for (const key of standardKeys) {
        if (obj[key]) {
          const message = extractMessage(obj[key]);
          if (message) return message;
        }
      }

      const allKeys = Object.keys(obj);
      for (const key of allKeys) {
        if (obj[key]) {
          const message = extractMessage(obj[key]);
          if (message) {
            const formattedKey = formatKey(key);
            if (
              message.toLowerCase().includes(formattedKey.toLowerCase().split(" ")[0])
            ) {
              return message;
            }
            return `${formattedKey}: ${message}`;
          }
        }
      }
    }

    return null;
  };

  const finalMessage = extractMessage(data);
  return finalMessage || "Something went wrong, please try again.";
};  