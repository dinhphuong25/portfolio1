import type { Metadata } from "next";
import TipsPageClient from "@/components/pages/TipsPageClient";

export const metadata: Metadata = {
    title: "Thủ thuật | Đình Phương",
    description: "Kho tàng mẹo vặt, thủ thuật công nghệ, tối ưu quy trình và những bài học thực chiến hữu ích.",
    alternates: {
        canonical: "/tips",
    },
    openGraph: {
        title: "Thủ thuật | Guides & Tips | Đình Phương",
        description: "Kho tàng mẹo vặt, thủ thuật công nghệ, tối ưu quy trình và những bài học thực chiến hữu ích.",
        url: "/tips",
        images: ["/opengraph-image"],
    },
};

export default function TipsPage() {
    return <TipsPageClient />;
}
