const KEY = 'TH4_BIEU_MAU';

function getData() {
  return JSON.parse(localStorage.getItem(KEY) || '[]');
}

function setData(data: any[]) {
  localStorage.setItem(KEY, JSON.stringify(data));
}

export async function getFields() {
  return getData();
}

export async function createField(field: any) {
  const data = getData();

  const newField = {
    id: `${Date.now()}`,
    ...field,
  };

  data.push(newField);
  setData(data);
}

export async function deleteField(id: string) {
  const data = getData().filter((i: any) => i.id !== id);
  setData(data);
}