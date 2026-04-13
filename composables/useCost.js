/**
 @param {number|string}          cost   -> Число или строка из числа.
 @example '100000' || 100000

 @param {boolean}                isHideSign -> Скрывает знак рубля.
 @default false
 @example true

 @return 100 000₽
 */

export function useCost(cost, isHideSign = false) {
  return cost
    ? `${String(cost).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')}${isHideSign ? '' : ' ₽'}`
    : `0${isHideSign ? '' : ' ₽'}`;
}
