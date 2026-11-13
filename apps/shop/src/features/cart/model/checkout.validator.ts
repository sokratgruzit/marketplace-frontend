import { z } from "zod";

/**
 * Strict validation blueprint for a DaData suggestion object containing a postal code.
 */
export const dadataAddressSchema = z.object(
  {
    value: z.string().min(1, "Необходимо выбрать адрес из выпадающего списка"),
    data: z.object(
      {
        postal_code: z
          .string(
            "Выбранный адрес не содержит почтового индекса для Почты России. Укажите дом точнее",
          )
          .min(
            6,
            "Выбранный адрес не содержит почтового индекса для Почты России. Укажите дом точнее",
          ),
        country: z.string().optional().nullable(),
        region_with_type: z.string().optional().nullable(),
        region: z.string().optional().nullable(),
        city: z.string().optional().nullable(),
        settlement: z.string().optional().nullable(),
        street_with_type: z.string().optional().nullable(),
        street: z.string().optional().nullable(),
        house: z.string().optional().nullable(),
        flat: z.string().optional().nullable(),
        room: z.string().optional().nullable(),
      },
      "Необходимо выбрать адрес доставки из выпадающего списка",
    ),
  },
  "Необходимо выбрать адрес доставки из выпадающего списка",
);

export type DadataAddressInput = z.infer<typeof dadataAddressSchema>;

/**
 * Strict validation blueprint for verifying the workshop pickup address via DaData.
 */
export const pickupAddressSchema = z.object(
  {
    value: z
      .string()
      .min(
        1,
        "Необходимо выбрать адрес мастерской из выпадающего списка Дадаты",
      ),
    data: z.object(
      {
        postal_code: z
          .string(
            "Не удалось определить почтовый индекс мастерской. Пожалуйста, укажите адрес точнее (до номера дома) и выберите его из списка",
          )
          .min(
            6,
            "Не удалось определить почтовый индекс мастерской. Пожалуйста, укажите адрес точнее (до номера дома) и выберите его из списка",
          ),
      },
      "Необходимо выбрать адрес мастерской из выпадающего списка Дадаты",
    ),
  },
  "Необходимо выбрать адрес мастерской из выпадающего списка Дадаты",
);

export type PickupAddressInput = z.infer<typeof pickupAddressSchema>;

/**
 * Strict validation blueprint for final order checkout submission.
 */
export const checkoutSubmitSchema = z.object({
  selectedAddressId: z
    .string()
    .min(1, "Необходимо выбрать сохранённый адрес доставки"),
  deliveryPostalCode: z
    .string("Оба адреса должны содержать почтовый индекс!")
    .min(6, "Оба адреса должны содержать почтовый индекс!"),
  pickupPostalCode: z
    .string("Оба адреса должны содержать почтовый индекс!")
    .min(6, "Оба адреса должны содержать почтовый индекс!"),
  items: z
    .array(
      z.object({
        productId: z.string().min(1),
        quantity: z.number().int().positive(),
      }),
    )
    .min(1, "Корзина не может быть пустой"),
});

export type CheckoutSubmitInput = z.infer<typeof checkoutSubmitSchema>;
