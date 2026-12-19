import type { Metadata } from "next";
import { RentalCartCheckout } from "@/components/rental/rental-cart-checkout";
export const metadata:Metadata={title:"Giỏ thuê | Decaz Agency Rental"};
export default function RentalCartPage(){return <RentalCartCheckout/>}
