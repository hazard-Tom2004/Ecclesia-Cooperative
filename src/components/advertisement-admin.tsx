"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { ArrowRight, Check, Upload } from "@/components/icons";
import type { AdvertisementAsset } from "@/lib/cloudinary";

export function AdvertisementAdmin() {
  const [checking, setChecking] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [images, setImages] = useState<AdvertisementAsset[]>([]);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [imageError, setImageError] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const loadImages = useCallback(async () => {
    try {
      const response = await fetch("/api/advertisements", { cache: "no-store" });
      const result = await response.json() as { advertisements?: AdvertisementAsset[] };
      if (!response.ok) throw new Error("Could not load flyers. Please try again.");
      setImages(result.advertisements || []);
      setImageError("");
    } catch {
      setImageError("Could not load flyers. Please try again.");
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/session", { cache: "no-store" }).then((response) => response.json()).then((result: { authenticated?: boolean }) => {
      if (active) {
        setAuthenticated(!!result.authenticated);
        setChecking(false);
        if (result.authenticated) void loadImages();
      }
    }).catch(() => { if (active) setChecking(false); });
    return () => { active = false; };
  }, [loadImages]);

  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      const response = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ username, password }) });
      const result = await response.json() as { authenticated?: boolean; message?: string };
      if (!response.ok) throw new Error(result.message || "Sign in failed.");
      setAuthenticated(!!result.authenticated);
      setPassword("");
      setMessage("You’re signed in.");
      await loadImages();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Sign in failed.");
    } finally {
      setBusy(false);
    }
  }

  async function upload(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedFiles.length) {
      setMessage("Choose at least one flyer image.");
      return;
    }
    setBusy(true);
    setMessage(`Uploading ${selectedFiles.length} image${selectedFiles.length === 1 ? "" : "s"}…`);
    let uploaded = 0;
    try {
      for (const file of selectedFiles) {
        const data = new FormData();
        data.set("file", file);
        const response = await fetch("/api/admin/advertisements", { method: "POST", body: data });
        const result = await response.json() as { advertisement?: AdvertisementAsset; message?: string };
        if (!response.ok) throw new Error(result.message || `Could not upload ${file.name}.`);
        uploaded += 1;
      }
      setMessage(`${uploaded} flyer${uploaded === 1 ? "" : "s"} uploaded to Cloudinary.`);
      setSelectedFiles([]);
      const input = document.getElementById("advertisement-files") as HTMLInputElement | null;
      if (input) input.value = "";
      await loadImages();
    } catch (error) {
      setMessage(error instanceof Error ? `${uploaded} uploaded. ${error.message}` : `${uploaded} uploaded. One or more images could not be uploaded.`);
      await loadImages();
    } finally {
      setBusy(false);
    }
  }

  async function logout() {
    await fetch("/api/admin/session", { method: "DELETE" });
    setAuthenticated(false);
    setMessage("You’re signed out.");
  }

  async function deleteFlyer(image: AdvertisementAsset) {
    if (!window.confirm("Delete this flyer from Cloudinary and the public advertisement page?")) return;
    setDeletingId(image.publicId);
    setMessage("");
    try {
      const response = await fetch("/api/admin/advertisements", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ publicId: image.publicId }) });
      const result = await response.json() as { message?: string };
      if (!response.ok) throw new Error(result.message || "Could not delete this flyer.");
      setImages((current) => current.filter((item) => item.publicId !== image.publicId));
      setMessage("Flyer deleted.");
      await loadImages();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not delete this flyer.");
    } finally {
      setDeletingId(null);
    }
  }

  if (checking) return <div className="admin-state" aria-live="polite">Checking admin session…</div>;

  if (!authenticated) return <form className="admin-login-card" onSubmit={login}>
    <span className="admin-lock-mark">E</span><span className="eyebrow">Ecclesia admin</span><h2>Sign in to manage flyers.</h2><p>Use the admin credentials configured in the server’s .env.local file.</p>
    <label>Username<input name="username" autoComplete="username" value={username} onChange={(event) => setUsername(event.target.value)} required /></label>
    <label>Password<input name="password" type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required /></label>
    <button className="button button-dark" type="submit" disabled={busy}>{busy ? "Signing in…" : "Sign in"}<ArrowRight size={17} /></button>
    {message && <p className="admin-message" role="status">{message}</p>}
  </form>;

  return <div className="admin-dashboard">
    <header className="admin-dashboard-heading"><div><span className="eyebrow">Advertisement library</span><h2>Upload flyer images.</h2><p>Images are stored in the Ecclesia advertisement folder in Cloudinary and shown on the public Advertisement page.</p></div><button className="admin-signout" type="button" onClick={logout}>Sign out</button></header>
    <form className="admin-upload-card" onSubmit={upload}>
      <label className="admin-file-picker" htmlFor="advertisement-files"><Upload size={22} /><span><strong>Select flyer images</strong><small>JPEG, PNG or WebP · up to 10 MB each · select multiple files</small></span><input id="advertisement-files" type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={(event) => setSelectedFiles(Array.from(event.target.files || []))} /></label>
      {selectedFiles.length > 0 && <p className="admin-selection">{selectedFiles.map((file) => file.name).join(" · ")}</p>}
      <button className="button button-dark" type="submit" disabled={busy || selectedFiles.length === 0}>{busy ? "Uploading…" : "Upload to Cloudinary"}<ArrowRight size={17} /></button>
      {message && <p className="admin-message" role="status">{message.startsWith("You’re signed in") ? <Check size={16} /> : null}{message}</p>}
    </form>
    <section className="admin-current-images"><div className="admin-images-heading"><div><span className="eyebrow">Cloudinary</span><h3>Uploaded flyers</h3></div><span>{images.length} images</span></div>
      {imageError && <p className="admin-message" role="alert">{imageError} <button type="button" onClick={() => void loadImages()}>Retry</button></p>}
      {images.length ? <div className="admin-image-grid">{images.map((image) => <article key={image.publicId}><a href={image.secureUrl} target="_blank" rel="noreferrer"><img src={image.secureUrl} alt="Uploaded advertisement flyer" /><span>{image.publicId.split("/").pop()}</span></a><button className="admin-delete-flyer" type="button" disabled={deletingId !== null || busy} onClick={() => void deleteFlyer(image)}>{deletingId === image.publicId ? "Deleting…" : "Delete flyer"}</button></article>)}</div> : !imageError && <p className="admin-empty">No flyers uploaded yet.</p>}
    </section>
  </div>;
}
