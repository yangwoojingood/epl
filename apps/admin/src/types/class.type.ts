interface Class {
  id: string
  name: string
  title: string
  url: string
  order_num: number
}

interface SubClass {
  id: string
  title: string
  imgSrc: string
  order_num: number
}

export type { Class, SubClass }
