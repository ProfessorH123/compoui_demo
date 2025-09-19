import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "compoui";
import { Button } from "compoui";
import { User, CheckCircle } from "lucide-react";

const CardsExample = () => {
    return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-4xl font-bold text-gray-800 text-center mb-12">
        Card Component Examples
      </h1>

      {/* Flex container for cards */}
      <div className="flex flex-wrap gap-6 justify-center">
        {/* Simple Card */}
        <Card className="w-80">
          <CardHeader>
            <CardTitle>Simple Card</CardTitle>
            <CardDescription>A basic card with title and description.</CardDescription>
          </CardHeader>
          <CardContent>
            This is a simple card. You can put any content here: text, images, lists, etc.
          </CardContent>
          <CardFooter>
            <Button size="sm" color="blue">Action</Button>
          </CardFooter>
        </Card>

        {/* User Profile Card */}
        <Card className="w-80">
          <CardHeader className="flex items-center gap-2">
            <User className="h-6 w-6 text-purple-500" />
            <CardTitle>Jane Doe</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>Email: jane.doe@example.com</CardDescription>
            <CardDescription>Role: Product Manager</CardDescription>
          </CardContent>
          <CardFooter>
            <Button size="sm" color="green" leftIcon={CheckCircle}>Approve</Button>
            <Button size="sm" color="red">Reject</Button>
          </CardFooter>
        </Card>

        {/* Custom Content Card */}
        <Card className="w-80">
          <CardHeader>
            <CardTitle>Newsletter Signup</CardTitle>
            <CardDescription>Subscribe to our newsletter to get updates.</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="flex flex-col gap-3">
              <input
                type="text"
                placeholder="Your name"
                className="border p-2 rounded focus:ring-2 focus:ring-blue-400 outline-none"
              />
              <input
                type="email"
                placeholder="Your email"
                className="border p-2 rounded focus:ring-2 focus:ring-blue-400 outline-none"
              />
            </form>
          </CardContent>
          <CardFooter>
            <Button size="md" color="blue">Subscribe</Button>
          </CardFooter>
        </Card>

        {/* Multi-action Card */}
        <Card className="w-80">
          <CardHeader>
            <CardTitle>Task Card</CardTitle>
            <CardDescription>Task: Finish UI Design</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">
              This task needs to be completed by the end of the week. Make sure to review
              all components and test responsiveness.
            </p>
          </CardContent>
          <CardFooter>
            <Button size="sm" color="teal">Mark Complete</Button>
            <Button size="sm" color="gray">Edit</Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
};

export default CardsExample;
