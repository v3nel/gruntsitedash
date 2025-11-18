import {
    Dialog,
    DialogTrigger,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { LucideIcon } from "lucide-react";
import { ReactNode } from "react";


interface AppDialogProps {
    triggerText: string;
    triggerIcon?: LucideIcon;
    title: string;
    description: string;
    children?: ReactNode;
}

export function AppDialog(
    {
        triggerText,
        triggerIcon : Icon,
        title,
        description,
        children
    }: AppDialogProps
) {
    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button>
                    {Icon && <Icon/>}
                    {triggerText}
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{title}</DialogTitle>
                    <DialogDescription>
                        {description}
                    </DialogDescription>
                </DialogHeader>
                {children}
            </DialogContent>
        </Dialog>
    );
}
