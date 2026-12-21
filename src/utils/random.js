export const randomInt = (min, max) => {
    return Math.floor(
        Math.random() * (max - min + 1)
    );
};

export const pick = array => {
    return array[
        Math.floor(Math.random() * array.length)
    ];
};