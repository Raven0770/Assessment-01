import { useState } from "react";
import {
    Dialog,
    Card,
    CardHeader,
    CardBody,
    CardFooter,
    Typography,
    Input,
    Select,
    Option,
    Textarea,
    Button
} from "@material-tailwind/react";
import { useAuth } from "../../hooks/useAuth";

export function TicketModal({className = ""}) {
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("")
    const [priority, setPriority] = useState("MEDIUM")
    const {createTicket} = useAuth();


    const handleOpen = () => {
        setOpen((cur) => !cur);
        setError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!title.trim() || !description.trim()) {
            setError("Title and Description are Required");
            return;
        }

        setLoading(true);
        try {
            const ticketPayload = {
                title: title.trim(),
                description: description.trim(),
                priority,
            }
            await createTicket(ticketPayload);

            setTitle("");
            setDescription("");
            setPriority("MEDIUM");
            setOpen(false)

        } catch (err) {
            console.error(err.message || "Something Went Wrong")
            setError((err.message || "Something Went Wrong"))
        }
        finally {
            setLoading(false);
        }
    }


    return (
        <>
            <Button onClick={handleOpen} className={className}>
                Create Ticket
            </Button>
            <Dialog
                size="xs"
                open={open}
                handler={handleOpen}
                className="bg-white shadow-xl"
            >
                <Card className="mx-auto w-full max-w-[24rem]">
                    <form onSubmit={handleSubmit}>
                        <CardBody className="flex flex-col gap-4">
                            <Typography variant="h4" color="blue-gray">
                                Create Ticket{/* Sign In */}
                            </Typography>
                            <Typography
                                className="mb-3 font-normal"
                                variant="paragraph"
                                color="gray"
                            >
                                Enter Ticket Details{/* Enter your email and password to Sign In. */}
                            </Typography>

                            {error && (
                                <Typography variant="small" color="red" className="font-medium">
                                    {error}
                                </Typography>
                            )}

                            <Typography className="-mb-2" variant="h6">
                                Ticket Title
                            </Typography>
                            <Input 
                                label="Eg. Router Problem" 
                                size="lg" 
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                required
                            />
                            <Typography className="-mb-2" variant="h6">
                                Description{/* Your Password */}
                            </Typography>
                            <Textarea 
                                label="Description" 
                                size="lg" 
                                value = {description}
                                onChange = {(e)=> setDescription(e.target.value)}
                                required
                            />
                            <div className="w-full">
                                <Select 
                                    label="Select Priority" 
                                    size="lg"
                                    value={priority}
                                    onChange={(val)=> setPriority(val)}
                                >
                                    <Option value="HIGH">HIGH</Option>
                                    <Option value="MEDIUM" >MEDIUM</Option>
                                    <Option value="LOW">LOW</Option>
                                </Select>
                            </div>
                        </CardBody>
                        <CardFooter className="pt-0">

                            <Button 
                                variant="gradient" 
                                type="submit" 
                                fullWidth 
                                disabled={loading}
                            >
                                {loading? "Creating Ticket":"Create Ticket"}
                            </Button>
                        </CardFooter>
                    </form>
                </Card>
            </Dialog >
        </>
    );
}