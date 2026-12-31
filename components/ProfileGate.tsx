"use client";
import { useState } from "react";
import { useApp, PROFILE_COLORS, MAX_PROFILES } from "@/lib/store";

function ProfileScreen() {
  const {
    profiles,
    manageMode,
    selectProfile,
    addProfile,
    renameProfile,
    deleteProfile,
  } = useApp();
  const [managing, setManaging] = useState(manageMode);
  const [adding, setAdding] = useState(profiles.length === 0);
  const [name, setName] = useState("");
  const [color, setColor] = useState(
    PROFILE_COLORS[profiles.length % PROFILE_COLORS.length]
  );

  const title = adding
    ? profiles.length === 0
      ? "Create your profile"
      : "Add profile"
    : managing
    ? "Manage Profiles"
    : "Who's watching?";

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    addProfile(name, color);
    setName("");
    setColor(PROFILE_COLORS[(profiles.length + 1) % PROFILE_COLORS.length]);
    setAdding(false);
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#141414] px-6 py-12 text-white">
      <h1 className="mb-10 text-center text-4xl font-medium md:text-5xl">
        {title}
      </h1>

      {adding ? (
        <form onSubmit={submit} className="flex w-full max-w-md flex-col gap-6">
          <div className="flex items-center gap-4">
            <div
              className="flex h-24 w-24 shrink-0 items-center justify-center rounded text-4xl font-bold"
              style={{ background: color }}
            >
              {name.trim().charAt(0).toUpperCase() || "?"}
            </div>
            <input
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={20}
              placeholder="Name"
              className="w-full rounded bg-white/10 px-4 py-3 outline-none focus:bg-white/20"
            />
          </div>

          <div className="flex gap-3">
            {PROFILE_COLORS.map((c) => (
              <button
                type="button"
                key={c}
                onClick={() => setColor(c)}
                aria-label={`Colour ${c}`}
                className={`h-8 w-8 rounded-full border-2 ${
                  color === c ? "border-white" : "border-transparent"
                }`}
                style={{ background: c }}
              />
            ))}
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={!name.trim()}
              className="rounded bg-white px-6 py-2 font-semibold text-black transition hover:bg-white/80 disabled:opacity-40"
            >
              Save
            </button>
            {profiles.length > 0 && (
              <button
                type="button"
                onClick={() => setAdding(false)}
                className="rounded border border-white/40 px-6 py-2 text-gray-300 transition hover:border-white hover:text-white"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      ) : (
        <>
          <div className="flex flex-wrap justify-center gap-6">
            {profiles.map((p) => (
              <div
                key={p.id}
                className="flex w-28 flex-col items-center gap-3 md:w-36"
              >
                <button
                  onClick={() => !managing && selectProfile(p.id)}
                  className={`relative flex h-28 w-28 items-center justify-center rounded text-5xl font-bold ring-white transition md:h-36 md:w-36 ${
                    managing ? "" : "hover:ring-4"
                  }`}
                  style={{ background: p.color }}
                >
                  {p.name.charAt(0).toUpperCase()}
                  {managing && (
                    <span className="absolute inset-0 flex items-center justify-center rounded bg-black/50 text-3xl">
                      ✎
                    </span>
                  )}
                </button>
                <span className="max-w-full truncate text-gray-300">
                  {p.name}
                </span>
                {managing && (
                  <div className="flex gap-3 text-sm">
                    <button
                      onClick={() => {
                        const n = window.prompt("Profile name", p.name);
                        if (n) renameProfile(p.id, n);
                      }}
                      className="text-gray-300 underline hover:text-white"
                    >
                      Rename
                    </button>
                    {profiles.length > 1 && (
                      <button
                        onClick={() => {
                          if (
                            window.confirm(
                              `Delete "${p.name}"? Its My List will be removed too.`
                            )
                          ) {
                            deleteProfile(p.id);
                          }
                        }}
                        className="text-red-400 underline hover:text-red-300"
                      >
                        Delete
                      </button>
                    )}
                  </div>
                )}
              </div>
            ))}

            {profiles.length < MAX_PROFILES && (
              <button
                onClick={() => setAdding(true)}
                className="flex w-28 flex-col items-center gap-3 md:w-36"
              >
                <span className="flex h-28 w-28 items-center justify-center rounded border-2 border-dashed border-white/40 text-5xl text-gray-400 transition hover:border-white hover:text-white md:h-36 md:w-36">
                  +
                </span>
                <span className="text-gray-300">Add Profile</span>
              </button>
            )}
          </div>

          <button
            onClick={() => setManaging((m) => !m)}
            className="mt-12 rounded border border-gray-500 px-8 py-2 text-sm tracking-widest text-gray-300 transition hover:border-white hover:text-white"
          >
            {managing ? "DONE" : "MANAGE PROFILES"}
          </button>
        </>
      )}
    </div>
  );
}

export default function ProfileGate({
  children,
}: {
  children: React.ReactNode;
}) {
  const { ready, active } = useApp();
  if (!ready) return <div className="min-h-screen bg-black" />;
  if (!active) return <ProfileScreen />;
  return <>{children}</>;
}