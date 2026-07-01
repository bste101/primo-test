import merge from "./index";

/**
 * Collection 1 always min to max
 * Collection 2 always max to min
 * Collection 3 always min to max
 * Merge all three collections into one sorted collection
 */

/**
 * Test suite for the merge function.
 */

describe("merge function", () => {
    test("merges three sorted arrays into one sorted array", () => {
        const collection_1 = [1, 3, 5];
        const collection_2 = [6, 4, 2];
        const collection_3 = [7, 8, 9];
        const result = merge(collection_1, collection_2, collection_3);
        expect(result).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    });
});

/**
 * Additional test cases for the merge function.
 */

describe("merge function - additional test cases", () => {
    test("merges arrays with negative numbers", () => {
        const collection_1 = [-3, -1, 0];   
        const collection_2 = [2, 1, -2];
        const collection_3 = [-4, 3, 4];
        const result = merge(collection_1, collection_2, collection_3);
        expect(result).toEqual([-4, -3, -2, -1, 0, 1, 2, 3, 4]);
    });
});

/**
 * Test case for the merge function with empty arrays.
 */

describe("merge function - empty arrays", () => {
    test("merges empty arrays", () => {
        const collection_1: number[] = [];
        const collection_2: number[] = [];
        const collection_3: number[] = [];
        const result = merge(collection_1, collection_2, collection_3);
        expect(result).toEqual([]);
    });
});

/**
 * Test case for the merge function with single-element arrays.
 */
describe("merge function - single-element arrays", () => {
    test("merges single-element arrays", () => {
        const collection_1 = [1];
        const collection_2 = [2];
        const collection_3 = [3];
        const result = merge(collection_1, collection_2, collection_3);
        expect(result).toEqual([1, 2, 3]);
    });
});

/**
 * Test case for the merge function with arrays of different lengths.
 */
describe("merge function - arrays of different lengths", () => {
    test("merges arrays of different lengths", () => {
        const collection_1 = [1, 3, 5, 7];
        const collection_2 = [6, 4];
        const collection_3 = [8, 9];
        const result = merge(collection_1, collection_2, collection_3);
        expect(result).toEqual([1, 3, 4, 5, 6, 7, 8, 9]);
    });
});

/**
 * Test case for the merge function with arrays containing duplicate values.
 */
describe("merge function - arrays with duplicate values", () => {
    test("merges arrays with duplicate values", () => {
        const collection_1 = [1, 2, 2, 3];
        const collection_2 = [5, 4, 4, 3];
        const collection_3 = [5, 6, 6, 7];
        const result = merge(collection_1, collection_2, collection_3);
        expect(result).toEqual([1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7]);
    });
});
