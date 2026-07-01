export function merge(
  collection_1: number[],
  collection_2: number[],
  collection_3: number[],
): number[] {
  let allCollections: number[] = [];
  let i = 0;
  let j = collection_2.length - 1;
  let k = 0;

  while (i < collection_1.length || k < collection_3.length || j >= 0) {
    let value1 = collection_1[i] ?? Infinity;
    let value2 = collection_2[j] ?? Infinity;
    let value3 = collection_3[k] ?? Infinity;

    if (value1 <= value2 && value1 <= value3) {
        allCollections.push(value1);
        i++;
    }
    else if (value2 <= value1 && value2 <= value3) {
        allCollections.push(value2);
        j--;
    }
    else {
        allCollections.push(value3);
        k++;
    }
  }
  return allCollections;
}

export default merge;
