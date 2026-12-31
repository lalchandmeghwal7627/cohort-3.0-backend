
import { useEffect, useMemo, useState } from "react";
import axios from "axios";

const API_URL =
    import.meta.env.VITE_API_URL || "http://localhost:5000/api/note";

const initialInput = {
    title: "",
    description: "",
};

const getErrorMessage = (error) =>
    error.response?.data?.message || "Something went wrong. Please try again.";

function App() {
    const [input, setInput] = useState(initialInput);
    const [noteData, setNoteData] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const isEditing = Boolean(input._id);

    const getNotesData = async () => {
        try {
            setError("");
            const res = await axios.get(API_URL);
            setNoteData(res.data.notes || []);
        } catch (error) {
            setError(getErrorMessage(error));
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getNotesData();
    }, []);

    const changeInput = (e) => {
        const { name, value } = e.target;

        setInput((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const resetForm = () => {
        setInput(initialInput);
    };

    const onSubmit = async (e) => {
        e.preventDefault();

        try {
            setSaving(true);
            setMessage("");
            setError("");

            const payload = {
                title: input.title.trim(),
                description: input.description.trim(),
            };

            let res;

            if (isEditing) {
                res = await axios.put(`${API_URL}/${input._id}`, payload);
            } else {
                res = await axios.post(API_URL, payload);
            }

            setMessage(res.data.message);
            resetForm();
            await getNotesData();

        } catch (error) {
            setError(getErrorMessage(error));
        } finally {
            setSaving(false);
        }
    };

    const editNote = (note) => {
        setInput({
            _id: note._id,
            title: note.title,
            description: note.description,
        });

        setMessage("");
        setError("");

        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    const deleteNote = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this note?"
        );

        if (!confirmed) return;

        try {
            setError("");
            setMessage("");

            const res = await axios.delete(`${API_URL}/${id}`);

            setMessage(res.data.message);

            if (input._id === id) {
                resetForm();
            }

            await getNotesData();

        } catch (error) {
            setError(getErrorMessage(error));
        }
    };

    const filteredNotes = useMemo(() => {
        const query = search.toLowerCase().trim();

        return noteData.filter((note) =>
            `${note.title} ${note.description}`
                .toLowerCase()
                .includes(query)
        );
    }, [noteData, search]);

    const formatDate = (date) => {
        if (!date) return "Recently added";

        return new Date(date).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
        });
    };

    return (
        <div className="min-h-screen bg-[#f7f8fc] text-slate-800">

            <div className="flex min-h-screen">

                {/* Sidebar */}
                <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white px-6 py-8 md:flex md:flex-col">

                    <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-600 text-xl font-bold text-white">
                            N
                        </div>

                        <div>
                            <h1 className="text-xl font-bold tracking-tight">
                                NoteSpace
                            </h1>
                            <p className="text-xs text-slate-400">
                                Your personal workspace
                            </p>
                        </div>
                    </div>

                    <div className="mt-12">
                        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-400">
                            Workspace
                        </p>

                        <div className="flex items-center gap-3 rounded-xl bg-indigo-50 px-4 py-3 font-semibold text-indigo-700">
                            <span className="text-lg">▤</span>
                            All Notes
                            <span className="ml-auto rounded-lg bg-indigo-100 px-2 py-1 text-xs">
                                {noteData.length}
                            </span>
                        </div>
                    </div>

                    <div className="mt-auto rounded-2xl bg-slate-50 p-4">
                        <div className="mb-2 text-xl">✦</div>
                        <h3 className="font-semibold">Stay organized</h3>
                        <p className="mt-1 text-sm leading-6 text-slate-500">
                            Capture your ideas and keep everything in one place.
                        </p>
                    </div>

                </aside>

                {/* Main */}
                <main className="min-w-0 flex-1">

                    {/* Header */}
                    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
                        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">

                            <div>
                                <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600">
                                    Personal Workspace
                                </p>

                                <h2 className="mt-1 text-xl font-bold sm:text-2xl">
                                    My Notes
                                </h2>
                            </div>

                            <div className="relative w-full sm:w-72">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                                    ⌕
                                </span>

                                <input
                                    type="search"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Search your notes..."
                                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                                />
                            </div>

                        </div>
                    </header>

                    <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">

                        {/* Welcome */}
                        <section className="mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 to-violet-600 p-6 text-white shadow-lg shadow-indigo-200 sm:p-8">

                            <div className="max-w-2xl">
                                <p className="text-sm font-medium text-indigo-100">
                                    YOUR IDEAS, ORGANIZED
                                </p>

                                <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
                                    Make space for
                                    <br className="hidden sm:block" />
                                    your next big idea.
                                </h2>

                                <p className="mt-3 max-w-lg text-sm leading-6 text-indigo-100 sm:text-base">
                                    Write down your thoughts, save important
                                    information, and manage your notes easily.
                                </p>

                                <a
                                    href="#note-form"
                                    className="mt-6 inline-flex rounded-xl bg-white px-5 py-3 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-50"
                                >
                                    + Create a note
                                </a>
                            </div>

                        </section>

                        {/* Alerts */}
                        {message && (
                            <div className="mb-5 flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                                <span>{message}</span>
                                <button onClick={() => setMessage("")}>✕</button>
                            </div>
                        )}

                        {error && (
                            <div className="mb-5 flex items-center justify-between rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                                <span>{error}</span>
                                <button onClick={() => setError("")}>✕</button>
                            </div>
                        )}

                        {/* Form */}
                        <section
                            id="note-form"
                            className="mb-10 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
                        >

                            <div className="mb-6 flex items-center justify-between gap-3">
                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600">
                                        {isEditing ? "EDIT NOTE" : "NEW NOTE"}
                                    </p>

                                    <h3 className="mt-1 text-xl font-bold">
                                        {isEditing ? "Update your note" : "Create a new note"}
                                    </h3>
                                </div>

                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-xl text-indigo-600">
                                    ✎
                                </div>
                            </div>

                            <form onSubmit={onSubmit} className="space-y-4">

                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                                        Note title
                                    </label>

                                    <input
                                        type="text"
                                        name="title"
                                        value={input.title}
                                        onChange={changeInput}
                                        required
                                        maxLength={100}
                                        placeholder="Give your note a title..."
                                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                                        Description
                                    </label>

                                    <textarea
                                        name="description"
                                        value={input.description}
                                        onChange={changeInput}
                                        required
                                        minLength={10}
                                        rows={4}
                                        placeholder="Write your thoughts here..."
                                        className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                                    />
                                    <p className="mt-1 text-right text-xs text-slate-400">
                                        Minimum 10 characters
                                    </p>
                                </div>

                                <div className="flex flex-wrap gap-3 pt-1">

                                    <button
                                        type="submit"
                                        disabled={saving}
                                        className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-200 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        {saving
                                            ? "Please wait..."
                                            : isEditing
                                                ? "Save changes"
                                                : "+ Add note"}
                                    </button>

                                    {isEditing && (
                                        <button
                                            type="button"
                                            onClick={resetForm}
                                            className="rounded-xl border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                                        >
                                            Cancel edit
                                        </button>
                                    )}

                                </div>
                            </form>
                        </section>

                        {/* Notes heading */}
                        <section>

                            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600">
                                        YOUR COLLECTION
                                    </p>

                                    <h3 className="mt-1 text-2xl font-bold">
                                        All Notes
                                    </h3>
                                </div>

                                <p className="text-sm text-slate-500">
                                    {filteredNotes.length}{" "}
                                    {filteredNotes.length === 1 ? "note" : "notes"}
                                </p>
                            </div>

                            {loading ? (
                                <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-slate-500">
                                    Loading your notes...
                                </div>
                            ) : filteredNotes.length === 0 ? (
                                <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-14 text-center">
                                    <div className="text-4xl">📝</div>

                                    <h4 className="mt-4 text-lg font-bold text-slate-800">
                                        {search ? "No matching notes" : "No notes yet"}
                                    </h4>

                                    <p className="mt-2 text-sm text-slate-500">
                                        {search
                                            ? "Try searching with another keyword."
                                            : "Create your first note to get started."}
                                    </p>
                                </div>
                            ) : (

                                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">

                                    {filteredNotes.map((note, index) => (
                                        <article
                                            key={note._id}
                                            className="group flex min-h-60 flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-100/60"
                                        >

                                            <div className="mb-5 flex items-start justify-between gap-3">
                                                <div className={`flex h-10 w-10 items-center justify-center rounded-xl text-lg ${
                                                    index % 3 === 0
                                                        ? "bg-amber-50 text-amber-600"
                                                        : index % 3 === 1
                                                            ? "bg-indigo-50 text-indigo-600"
                                                            : "bg-emerald-50 text-emerald-600"
                                                }`}>
                                                    ✎
                                                </div>

                                                <span className="rounded-lg bg-slate-50 px-3 py-1 text-xs text-slate-500">
                                                    Note {index + 1}
                                                </span>
                                            </div>

                                            <h4 className="break-words text-lg font-bold text-slate-800">
                                                {note.title}
                                            </h4>

                                            <p className="mt-3 flex-1 whitespace-pre-wrap break-words text-sm leading-7 text-slate-500">
                                                {note.description}
                                            </p>

                                            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">

                                                <span className="text-xs text-slate-400">
                                                    {formatDate(note.createdAt)}
                                                </span>

                                                <div className="flex gap-2">
                                                    <button
                                                        onClick={() => editNote(note)}
                                                        className="rounded-lg bg-indigo-50 px-3 py-2 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-100"
                                                    >
                                                        Edit
                                                    </button>

                                                    <button
                                                        onClick={() => deleteNote(note._id)}
                                                        className="rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-100"
                                                    >
                                                        Delete
                                                    </button>
                                                </div>

                                            </div>

                                        </article>
                                    ))}

                                </div>
                            )}

                        </section>

                        <footer className="mt-12 border-t border-slate-200 py-6 text-center text-xs text-slate-400">
                            NoteSpace · Built with React, Tailwind CSS and Express.js
                        </footer>

                    </div>
                </main>
            </div>
        </div>
    );
}

export default App;
