import { Mail, MapPinned, Phone } from "lucide-react";
import { FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa";

export const contactData = [
    {
        type: "Contact Information",
        data: [
            {
                icon: Mail,
                title: 'Email',
                value: 'trubusku@gmail.com'
            },
            {
                icon: Phone,
                title: 'Phone',
                value: '+62 832-2359-1203'
            },
            {
                icon: FaWhatsapp,
                title: 'WhatsApp',
                value: '+62 832-2359-1203'
            },
            {
                icon: MapPinned,
                title: 'Alamat',
                value: 'Cilegon, Banten'
            },
        ]
    },
    {
        type: 'Social Media',
        data: [
            {
                icon: FaInstagram,
                title: 'Instagram',
                value: '@Trubusku',
                url: ''
            },
            {
                icon: FaTiktok,
                title: 'Tiktok',
                value: 'Trubusku',
                url: ''
            }    
        ]
    }
]