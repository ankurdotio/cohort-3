export default {
    transform: {
        "\\.js$": "@swc/jest",
        "\\.ts$": [ "@swc/jest", { jsc: { parser: { syntax: "typescript" } } } ],
    },
    moduleNameMapper: {
        "^(\\.{1,2}/.*)\\.js$": "$1",
    },
    resetMocks: true,
};