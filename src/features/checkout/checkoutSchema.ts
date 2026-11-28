import { z } from 'zod'
import { siteConfig } from '../../config/site'
import { isValidEgyptianMobile } from './checkoutUtils'

const areaIds: string[] = siteConfig.deliveryAreas.map((a) => a.id)

export const checkoutSchema = z.object({
  fullName: z.string().trim().min(3, 'checkout.errors.name'),
  phone: z.string().trim().refine(isValidEgyptianMobile, 'checkout.errors.phone'),
  deliveryArea: z.string().refine((id) => areaIds.includes(id), 'checkout.errors.area'),
  governorate: z.string().trim().min(2, 'checkout.errors.governorate'),
  city: z.string().trim().min(2, 'checkout.errors.city'),
  address: z.string().trim().min(10, 'checkout.errors.address'),
  notes: z.string().trim().max(500, 'checkout.errors.notes'),
})

export type CheckoutFormValues = z.infer<typeof checkoutSchema>


//Note: The error messages here are translation keys, not literal text, so that they update immediately whenever the user switches the language