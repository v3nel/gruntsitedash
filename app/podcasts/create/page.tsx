"use client";

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { useState } from "react";
import {} from "@/components/ui/table";
import { Plus } from "lucide-react";
import { AppDialog } from "@/components/app-dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { FieldGroup, Field, FieldLabel } from "@/components/ui/field";
import { CalendarInput } from "@/components/calendarinput";

export default function PodcastsPage() {
    const [isLoading, setIsLoading] = useState(false);
    const [calendaropen, setCalendarOpen] = useState(false);
    const [calendardate, setCalendarDate] = useState<Date | undefined>(undefined);

    const handleNewEpisodeClick = () => {
        console.log("button clicked !!");
    };

    const handleButtonClick = () => {
        setIsLoading(true);
        // Simuler une action asynchrone (comme un appel API)
        setTimeout(() => {
            setIsLoading(false); // Remettre à false après l'action
        }, 2000);
    };

    const handleNewEpisodeForm = () => {
        console.log("form submitted");
    };

    return (
        <div className="flex flex-col px-4 gap-6">
            <Card className="w-full">
                <CardHeader>
                    <CardTitle>Informations sur le podcast</CardTitle>
                    <CardDescription>
                        Entrez ici les informations diverses à propos du podcast
                        que vous souhaitez créer. Le titre, la description et la
                        cover.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form className="flex flex-row justify-between">
                        <div className="flex flex-col flex-1 gap-6">
                            <div className="flex flex-col gap-3">
                                <Label>Nom du podcast</Label>
                                <Input className="max-w-lg" name="name" />
                            </div>
                            <div className="flex flex-col gap-3">
                                <Label>Description</Label>
                                <Textarea
                                    className="max-w-xl min-h-20 resize-none"
                                    name="description"
                                    placeholder="Votre description ici..."
                                />
                            </div>
                        </div>
                    </form>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Épisodes</CardTitle>
                    <CardDescription>
                        Répertoriez les épisodes du podcast ainsi que la date de
                        sortie de ce dernier.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div>
                        <AppDialog
                            title="Nouvel Épisode "
                            description="Saisissez les informations sur l'épisode. Les champs ayant un * sont obligatoires"
                            triggerText="Nouvel Épisode"
                            triggerIcon={Plus}
                        >
                            <form onSubmit={() => handleNewEpisodeForm()} className="flex flex-col gap-4">
                                <FieldGroup>
                                    <Field>
                                        <FieldLabel>
                                            Nom de l'épisode *
                                        </FieldLabel>
                                        <Input name="episode_name" />
                                    </Field>
                                    <Field>
                                        <FieldLabel>Description *</FieldLabel>
                                        <Textarea
                                            name="episode_description"
                                            className="min-h-20 resize-none"
                                        />
                                    </Field>
                                    <Field orientation="horizontal">
                                        <Checkbox />
                                        <FieldLabel className="font-normal">
                                            Est ce que le podcast est
                                            téléchargeable
                                        </FieldLabel>
                                    </Field>
                                    <Field>
                                        <FieldLabel>
                                            Date de sortie *
                                        </FieldLabel>
                                        <CalendarInput 
                                            open={calendaropen}
                                            setOpen={setCalendarOpen}
                                            date={calendardate}
                                            setDate={setCalendarDate}
                                        />
                                    </Field>
                                    <Field>
                                        <FieldLabel>Lien Youtube</FieldLabel>
                                        <Input
                                            type="url"
                                            name="episode_youtube"
                                            placeholder="https://youtube.com/watch?v=..."
                                        />
                                    </Field>
                                </FieldGroup>
                                <div className="flex flex-row gap-2">
                                    <Button>Ajouter</Button>
                                    <Button variant="outline">Annuler</Button>
                                </div>
                            </form>
                        </AppDialog>
                    </div>
                </CardContent>
            </Card>
            <Button
                onClick={handleButtonClick}
                className="relative max-w-3xs overflow-hidden items-center justify-center"
                disabled={isLoading}
            >
                <span
                    className={`absolute transition-transform duration-450 ${
                        isLoading
                            ? "-translate-y-full opacity-0"
                            : "translate-y-0 opacity-100"
                    }`}
                >
                    Créer le podcast
                </span>
                <span
                    className={`absolute transition-transform duration-450 ${
                        isLoading
                            ? "translate-y-0 opacity-100"
                            : "translate-y-full opacity-0"
                    }`}
                >
                    <Spinner className="h-5 w-5 text-white" />
                </span>
            </Button>
        </div>
    );
}
