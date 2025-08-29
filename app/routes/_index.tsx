import { Archive, Folder, HardDriveUpload, Share2, Shield } from 'lucide-react';
import React from 'react';
import { Link } from 'react-router';
import FeatureCard from '~/components/FeatureCard';

export default function _index() {
  return (
    <div>
      {' '}
      <main>
        <section className="mx-auto max-w-6xl px-4 pt-16 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-yellow-500/30 bg-yellow-500/10 px-3 py-1 text-yellow-400 text-xs">
            Vault-grade saving
          </div>

          <h1 className="mt-6 text-5xl font-extrabold tracking-tight">
            Save the internet’s best videos —{' '}
            <span className="text-yellow-500">for good</span>.
          </h1>
          <p className="mt-4 text-gray-300 max-w-2xl mx-auto">
            Search, organize, and <strong>vault</strong> copies that survive
            takedowns. Share select folders with friends.
          </p>

          <div className="mt-8 flex items-center justify-center gap-3">
            <Link
              to="/app"
              className="rounded-xl px-5 py-3 bg-yellow-500 text-black font-semibold hover:bg-yellow-400"
            >
              Start searching
            </Link>
            <Link
              to="/signin"
              className="rounded-xl px-5 py-3 border border-white/20 hover:bg-white/10"
            >
              Sign in
            </Link>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <FeatureCard
            icon={<Shield className="h-5 w-5 text-yellow-500" />}
            title="Vault copies"
            desc="Store durable copies in private storage so you still have them if originals disappear."
          />
          <FeatureCard
            icon={<Archive className="h-5 w-5 text-cyan-300" />}
            title="Save anything"
            desc="Add from YouTube first; upload your own next. Titles, thumbnails, metadata captured."
          />
          <FeatureCard
            icon={<Folder className="h-5 w-5 text-emerald-300" />}
            title="Folders you control"
            desc="Create self-named folders and keep your library tidy."
          />
          <FeatureCard
            icon={<Share2 className="h-5 w-5 text-purple-300" />}
            title="Granular sharing"
            desc="Share a folder with specific friends only. You decide who sees what."
          />
          <FeatureCard
            icon={<HardDriveUpload className="h-5 w-5 text-orange-300" />}
            title="Your uploads"
            desc="Upload personal videos to your vault, organized from day one."
          />
          <FeatureCard
            icon={<Shield className="h-5 w-5 text-sky-300" />}
            title="Secure by default"
            desc="Private buckets, RLS policies, and explicit permissions from the start."
          />
        </section>

        <section className="mx-auto max-w-6xl px-4 my-20 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs">
            Ready when you are
          </div>
          <h2 className="mt-4 text-3xl font-bold">Build your vault today</h2>
          <p className="mt-2 text-gray-300">
            It takes seconds to start saving videos you never want to lose.
          </p>
          <div className="mt-6">
            <Link
              to="/search"
              className="rounded-xl px-5 py-3 bg-white text-black font-semibold hover:bg-gray-200"
            >
              Go to Search
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
