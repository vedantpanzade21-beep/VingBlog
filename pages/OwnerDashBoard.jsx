
import Container from "../components/containers/Container";
import {
    MessageSquare,
    Bug,
    Lightbulb,
    Star,
    Clock,
    CheckCircle2,
    ArrowUpRight,
    Search
} from "lucide-react";

import service from "../services/appwrite/databasesConfig";
import React from "react";

export default function OwnerDashBoard() {
    const [users , setUsers] = React.useState({});
    const [feedbacks, setFeedBacks] = React.useState([]);
    const [loading, setLoading] = React.useState(true);
    const [search, setSearch] = React.useState("");
    const [filter, setFilter] = React.useState("All");
    React.useEffect(() => {
        const AllFetchBacks = async () => {
            try {
                const fb = await service.getFeedBacks();

                const feedbacks = fb.rows || [];

                setFeedBacks(feedbacks)

                const uniqueUsers = [
                  ...new Set(feedbacks.map(fb => fb.userId))
                ]
                const userData = Promise.all(
                  uniqueUsers.map(async (userId) => {
                const user =  await service.getUser({
                    userId
                  })
                  return [userId , user]
                })
                )
                setUsers(Object.fromEntries(userData))

            } catch (error) {
                console.log("Feedback fetching error:", error);

            } finally {
                setLoading(false);
            }
        };

        AllFetchBacks();

    }, []);

    // Feedback statistics
    const stats = [
        {
            title: "Total Feedback",
            value: feedbacks.length,
            icon: MessageSquare,
            color: "text-cyan-500",
            bg: "bg-cyan-500/10"
        },
        {
            title: "Pending",
            value: feedbacks.filter(
                fb => fb.Status === "Pending"
            ).length,
            icon: Clock,
            color: "text-amber-500",
            bg: "bg-amber-500/10"
        },
        {
            title: "Reviewing",
            value: feedbacks.filter(
                fb => fb.Status === "Reviewing"
            ).length,
            icon: Bug,
            color: "text-blue-500",
            bg: "bg-blue-500/10"
        },
        {
            title: "Resolved",
            value: feedbacks.filter(
                fb => fb.Status === "Resolved"
            ).length,
            icon: CheckCircle2,
            color: "text-green-500",
            bg: "bg-green-500/10"
        }
    ];

    const statusStyle = {
        Pending: "bg-amber-500/10 text-amber-600",
        Reviewing: "bg-blue-500/10 text-blue-600",
        Resolved: "bg-green-500/10 text-green-600"
    };

    const typeIcon = {
        General: MessageSquare,
        Bug: Bug,
        Feature: Lightbulb
    };

    // Search and filter
    const filteredFeedbacks = feedbacks.filter((feedback) => {

        const matchesSearch =
            feedback.description?.toLowerCase().includes(search.toLowerCase()) ||
            feedback.userId?.toLowerCase().includes(search.toLowerCase());

        const matchesFilter =
            filter === "All" || feedback.type === filter;

        return matchesSearch && matchesFilter;
    });

    return (
        <Container>
            <div className="w-full min-h-screen py-8 space-y-8 dark:bg-zinc-950">

                {/* Header */}
                <div className="flex flex-col sm:flex-row
                    sm:items-center sm:justify-between gap-4">

                    <div>
                        <p className="text-sm text-black dark:text-white ml-6">
                            VingBlog Administration
                        </p>

                        <h1 className="text-3xl font-bold mt-1 ml-6 text-black dark:text-white">
                            Feedback Dashboard
                        </h1>

                        <p className="text-sm text-gray-500 dark:text-gray-200 mt-2 ml-6">
                            Manage and review feedback from your community.
                        </p>
                    </div>

                    <div className="flex items-center gap-2
                        rounded-xl border border-gray-200
                        dark:border-gray-700 px-4 py-3 mr-6">

                        <MessageSquare size={18}
                            className="text-cyan-500" />

                        <span className="text-sm font-medium text-black dark:text-gray-100 ">
                            Owner Panel
                        </span>
                    </div>
                </div>

                {/* Statistics */}
                <div className="grid grid-cols-1 sm:grid-cols-2
                    lg:grid-cols-4 gap-4 m-4">

                    {stats.map((item) => {
                        const Icon = item.icon;

                        return (
                            <div key={item.title}
                                className="p-5 rounded-2xl border
                                border-gray-200 dark:border-gray-800
                                bg-white dark:bg-gray-900">

                                <div className="flex justify-between items-center">

                                    <div className={`p-3 rounded-xl ${item.bg}`}>
                                        <Icon size={21} className={item.color} />
                                    </div>

                                    <ArrowUpRight size={18}
                                        className="text-gray-400 dark:text-white" />
                                </div>

                                <h2 className="text-3xl font-bold mt-4 ml-1 text-black dark:text-white">
                                    {item.value}
                                </h2>

                                <p className="text-sm text-gray-500 mt-1">
                                    {item.title}
                                </p>
                            </div>
                        );
                    })}
                </div>

                {/* Feedback Management */}
                <div className="space-y-5">

                    <div className="flex flex-col sm:flex-row
                        sm:items-center sm:justify-between gap-4">

                        <h2 className="text-xl font-bold  text-black dark:text-white ml-4">
                            Recent Feedback
                        </h2>

                        <div className="flex flex-wrap gap-2">

                            {/* Search */}
                            <div className="flex items-center gap-2
                                px-3 py-2 rounded-lg border
                                border-gray-200 dark:border-gray-700">

                                <Search size={16}
                                    className="text-gray-400 dark:text-white" />

                                <input
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Search feedback..."
                                    className="bg-transparent outline-none
                                    text-sm w-36 mr-4  text-black dark:text-white"
                                />
                            </div>

                            {/* Type Filter */}
                            <select
                                value={filter}
                                onChange={(e) => setFilter(e.target.value)}
                                className="px-3 py-2 rounded-lg border
                                border-gray-200 dark:border-gray-700
                                accent-bg-30 dark:accent-bg-90 text-sm outline-none ml-3 mr-4 text-black dark:text-white">

                                <option value="All">All Types</option>
                                <option value="General">General</option>
                                <option value="Bug">Bug</option>
                                <option value="Feature">Feature</option>
                            </select>
                        </div>
                    </div>

                    {/* Feedback Cards */}
                    {loading ? (

                        <p className="text-center py-10 text-gray-500">
                            Loading feedback...
                        </p>

                    ) : filteredFeedbacks.length === 0 ? (

                        <div className="text-center py-14
                            border border-dashed border-gray-300
                            dark:border-gray-700 rounded-2xl">

                            <MessageSquare size={32}
                                className="mx-auto text-gray-400 mb-3" />

                            <p className="font-medium  text-black dark:text-white">
                                No feedback found
                            </p>

                            <p className="text-sm text-gray-500 mt-1">
                                Feedback submissions will appear here.
                            </p>
                        </div>

                    ) : (

                        <div className="space-y-4">

                            {filteredFeedbacks.map((feedback) => {

                                const Icon =
                                    typeIcon[feedback.type] || MessageSquare;

                                return (
                                    <div key={feedback.$id}
                                        className="p-5 rounded-2xl border
                                        m-4
                                        border-gray-200 dark:border-gray-800
                                         text-black dark:text-white
                                        bg-white dark:bg-gray-900
                                        hover:border-cyan-500/50
                                        transition-colors">

                                        <div className="flex flex-col 
                                            sm:flex-row sm:justify-between gap-4">

                                            <div className="flex items-center gap-3">

                                                <div className="p-3 rounded-xl
                                                    bg-cyan-500/10">

                                                    <Icon size={20}
                                                        className="text-cyan-500" />
                                                </div>

                                                <div>
                                                    <h3 className="font-semibold">
                                                        {feedback.type} Feedback
                                                    </h3>

                                                    <p className="text-xs
                                                        text-gray-500 mt-1">
                                                        User: {users[feedback.userId]?.name || "Unknown User"}
                                                    </p>
                                                </div>
                                            </div>

                                            <span className={`w-fit h-fit
                                                px-3 py-1 rounded-full
                                                text-xs font-semibold
                                                ${statusStyle[feedback.Status] ||
                                                "bg-gray-500/10 text-gray-500"}`}>

                                                {feedback.Status}
                                            </span>
                                        </div>

                                        <p className="text-sm leading-6
                                            text-gray-600 dark:text-gray-300 mt-5">

                                            {feedback.description || "No message provided."}
                                        </p>

                                        <div className="flex items-center
                                            justify-between mt-5 pt-4
                                            border-t border-gray-100
                                            dark:border-gray-800">

                                            <div className="flex items-center gap-1">

                                                {feedback.rating ? (

                                                    [1, 2, 3, 4, 5].map((star) => (
                                                        <Star
                                                            key={star}
                                                            size={16}
                                                            fill={star <= feedback.rating
                                                                ? "#F59E0B"
                                                                : "none"}
                                                            className={star <= feedback.rating
                                                                ? "text-amber-500"
                                                                : "text-gray-300"}
                                                        />
                                                    ))

                                                ) : (
                                                    <span className="text-xs text-gray-400">
                                                        No rating
                                                    </span>
                                                )}
                                            </div>

                                            <span className="text-xs text-gray-400">
                                                {feedback.$createdAt
                                                    ? new Date(feedback.$createdAt)
                                                        .toLocaleDateString()
                                                    : "Date unavailable"}
                                            </span>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>
        </Container>
    );
}
