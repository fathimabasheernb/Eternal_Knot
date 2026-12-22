import { useState } from "react";
import {
  CalendarDays,
  MapPin,
  Users,
  Wallet,
  CheckCircle2,
  Circle,
  Sparkles,
} from "lucide-react";

const initialTasks = [
  "Choose your wedding venue",
  "Finalize your wedding budget",
  "Select catering services",
  "Book an event organizer",
  "Plan wedding decorations",
  "Arrange photography and videography",
  "Prepare wedding invitations",
  "Finalize guest arrangements",
];

export default function WeddingPlanner() {
  const [weddingDetails, setWeddingDetails] = useState({
    title: "",
    date: "",
    location: "",
    guests: "",
    budget: "",
  });

  const [tasks, setTasks] = useState(
    initialTasks.map((task) => ({
      title: task,
      completed: false,
    }))
  );

  const completedTasks = tasks.filter((task) => task.completed).length;
  const progress = Math.round((completedTasks / tasks.length) * 100);

  const handleChange = (e) => {
    setWeddingDetails({
      ...weddingDetails,
      [e.target.name]: e.target.value,
    });
  };

  const toggleTask = (index) => {
    setTasks((prevTasks) =>
      prevTasks.map((task, i) =>
        i === index
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  return (
    <section
      id="wedding-plan"
      className="bg-[#F9EAE5] px-6 py-24 md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-14 text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-[#A77B3D]">
            Your dream starts here
          </p>

          <h2 className="font-serif text-4xl font-semibold text-[#3B0718] md:text-5xl">
            Plan Your Perfect
            <span className="block italic text-[#A77B3D]">
              Wedding Day
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#75666A]">
            Organize your wedding details, manage your checklist and
            keep every important moment on track.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-5">

          {/* Wedding Details */}
          <div className="rounded-3xl bg-white p-7 shadow-sm lg:col-span-3 md:p-10">
            <div className="mb-8 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F9EAE5] text-[#7A263E]">
                <Sparkles size={23} />
              </div>

              <div>
                <h3 className="font-serif text-2xl font-semibold text-[#3B0718]">
                  Wedding Details
                </h3>
                <p className="mt-1 text-xs text-[#8B777B]">
                  Tell us about your special day
                </p>
              </div>
            </div>

            <div className="space-y-6">

              <div>
                <label className="mb-2 block text-sm font-medium text-[#49373B]">
                  Wedding Title
                </label>
                <input
                  type="text"
                  name="title"
                  value={weddingDetails.title}
                  onChange={handleChange}
                  placeholder="e.g. Our Dream Wedding"
                  className="w-full rounded-xl border border-[#EADCCB] bg-[#FFFDFC] px-4 py-3 text-sm outline-none transition focus:border-[#A77B3D]"
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm font-medium text-[#49373B]">
                    <CalendarDays size={16} className="text-[#A77B3D]" />
                    Wedding Date
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={weddingDetails.date}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-[#EADCCB] bg-[#FFFDFC] px-4 py-3 text-sm outline-none focus:border-[#A77B3D]"
                  />
                </div>

                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm font-medium text-[#49373B]">
                    <MapPin size={16} className="text-[#A77B3D]" />
                    Wedding Location
                  </label>
                  <input
                    type="text"
                    name="location"
                    value={weddingDetails.location}
                    onChange={handleChange}
                    placeholder="Enter location"
                    className="w-full rounded-xl border border-[#EADCCB] bg-[#FFFDFC] px-4 py-3 text-sm outline-none focus:border-[#A77B3D]"
                  />
                </div>

                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm font-medium text-[#49373B]">
                    <Users size={16} className="text-[#A77B3D]" />
                    Expected Guests
                  </label>
                  <input
                    type="number"
                    min="1"
                    name="guests"
                    value={weddingDetails.guests}
                    onChange={handleChange}
                    placeholder="Number of guests"
                    className="w-full rounded-xl border border-[#EADCCB] bg-[#FFFDFC] px-4 py-3 text-sm outline-none focus:border-[#A77B3D]"
                  />
                </div>

                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm font-medium text-[#49373B]">
                    <Wallet size={16} className="text-[#A77B3D]" />
                    Total Budget (₹)
                  </label>
                  <input
                    type="number"
                    min="0"
                    name="budget"
                    value={weddingDetails.budget}
                    onChange={handleChange}
                    placeholder="Enter your budget"
                    className="w-full rounded-xl border border-[#EADCCB] bg-[#FFFDFC] px-4 py-3 text-sm outline-none focus:border-[#A77B3D]"
                  />
                </div>
              </div>

              <div className="rounded-xl bg-[#FFF9F3] p-5">
                <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#A77B3D]">
                  Your celebration
                </p>

                <h4 className="font-serif text-xl font-semibold text-[#3B0718]">
                  {weddingDetails.title || "Your Dream Wedding"}
                </h4>

                <p className="mt-2 text-sm text-[#75666A]">
                  {weddingDetails.location || "Your chosen location"}
                </p>
              </div>
            </div>
          </div>

          {/* Checklist */}
          <div className="rounded-3xl bg-[#3B0718] p-7 text-white shadow-xl lg:col-span-2 md:p-9">

            <div className="mb-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#E5C47F]">
                Stay organized
              </p>

              <h3 className="font-serif text-3xl font-semibold">
                Wedding Checklist
              </h3>

              <p className="mt-3 text-sm leading-6 text-[#D8C5C8]">
                Complete each task and keep your preparations moving.
              </p>
            </div>

            {/* Progress */}
            <div className="mb-8 rounded-2xl bg-[#260510] p-5">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-sm text-[#D8C5C8]">
                  Your Progress
                </span>

                <span className="font-serif text-2xl text-[#E5C47F]">
                  {progress}%
                </span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-[#68404B]">
                <div
                  className="h-full rounded-full bg-[#E5C47F] transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <p className="mt-3 text-xs text-[#C9AFB4]">
                {completedTasks} of {tasks.length} tasks completed
              </p>
            </div>

            {/* Tasks */}
            <div className="space-y-4">
              {tasks.map((task, index) => (
                <button
                  key={index}
                  onClick={() => toggleTask(index)}
                  className="flex w-full items-center gap-3 text-left"
                >
                  {task.completed ? (
                    <CheckCircle2
                      size={20}
                      className="shrink-0 text-[#E5C47F]"
                    />
                  ) : (
                    <Circle
                      size={20}
                      className="shrink-0 text-[#BFA5AA]"
                    />
                  )}

                  <span
                    className={`text-sm transition ${
                      task.completed
                        ? "text-[#BFA5AA] line-through"
                        : "text-[#FFF9F3]"
                    }`}
                  >
                    {task.title}
                  </span>
                </button>
              ))}
            </div>

            <div className="mt-9 border-t border-[#704653] pt-6">
              <p className="text-center font-serif text-lg italic text-[#E5C47F]">
                Every little detail makes a beautiful memory.
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}