import { reducer, increment, AppState } from "../app/store";

describe("Redux reducer - AppState", () => {
    it("debe incrementar el contador cuando recibe INCREMENT", () => {
        const initial: AppState = { counter: 0 };
        const result = reducer(initial, increment());

        expect(result.counter).toBe(1);
    });

    it("debe conservar el estado ante una acción desconocida", () => {
        const initial: AppState = { counter: 7 };
        const result = reducer(initial, { type: "UNKNOWN" });

        expect(result).toEqual(initial);
    });
});