const baseUrl = "http://localhost:3001";

function getItems() {
  return fetch(`${baseUrl}/items`).then((res) => {
    if (res.ok) {
      return res.json();
    }

    throw new Error(`Error: ${res.status}`);
  });
}

function createItem(item) {
  return fetch(`${baseUrl}/items`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(item),
  }).then((res) => {
    if (res.ok) {
      return res.json();
    }

    throw new Error(`Error: ${res.status}`);
  });
}

function deleteItem(itemId) {
  return fetch(`${baseUrl}/items/${itemId}`, {
    method: "DELETE",
  }).then((res) => {
    if (res.ok) {
      return res.json();
    }

    throw new Error(`Error: ${res.status}`);
  });
}

export { getItems, createItem, deleteItem };
