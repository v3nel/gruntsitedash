import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle
} from "@/components/ui/card";
import Image from "next/image";

export default function PodcastsPage() {
    return (
        <div className="flex flex-col px-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                <Card>
                    <CardHeader>
                        <CardTitle>
                            Nombre d'écoutes
                        </CardTitle>
                        <CardDescription>
                            Combien d'écoutes on été comptabilisées sur les podcasts au cours des 7 derniers jours
                        </CardDescription>
                    </CardHeader>
                </Card>
                <Card></Card>
                <Card></Card>
                <Card>
                    <CardHeader>
                        <CardTitle>
                            Plus populaire
                        </CardTitle>
                        <CardDescription>
                            Podcasts le plus populaire au cours des 30 derniers jours
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex-col gap-2">
                            <Image 
                                src="/examples/grunttalks.jpeg"
                                layout="responsive"
                                width={16} 
                                height={9}
                                alt="Grunt Talks Cover"
                                className="rounded-lg object-cover"
                            />
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}