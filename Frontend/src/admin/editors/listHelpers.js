export function updateAt(list, index, value) {
  return list.map((item, i) => (i === index ? value : item));
}

export function removeAt(list, index) {
  return list.filter((_, i) => i !== index);
}

export function moveAt(list, index, direction) {
  const target = index + direction;
  if (target < 0 || target >= list.length) return list;
  const next = [...list];
  [next[index], next[target]] = [next[target], next[index]];
  return next;
}

export function readFileAsDataUrl(file, onLoad) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    if (typeof reader.result === "string") onLoad(reader.result);
  };
  reader.readAsDataURL(file);
}
