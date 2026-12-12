import { useEffect, useState } from 'react';
import { ApiError, apiRequest } from '../api';
import { Button, Card } from '../components';

export type Member = { id: number; name: string; email: string; role?: string };

export function ProjectMembers({id, members, reload}: {id: number; members: Member[]; reload: () => void}) {
  const [users, setUsers] = useState<Member[]>([]);
  const [selected, setSelected] = useState('');
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => {
    const controller = new AbortController();
    apiRequest<Member[]>('/users', {auth: true, signal: controller.signal})
      .then(setUsers)
      .catch(() => { if (!controller.signal.aborted) setError('Kullanıcı listesi yüklenemedi.'); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, []);
  const candidates = users.filter(user => !members.some(member => member.id === user.id));
  async function update(userId: number, remove: boolean) {
    setBusy(true);
    setError('');
    try {
      await apiRequest(remove ? `/projects/${id}/members/${userId}` : `/projects/${id}/members`, {
        auth: true, method: remove ? 'DELETE' : 'POST', body: remove ? undefined : {userId}, expectData: false,
      });
      reload();
    } catch (err) {
      setError(err instanceof ApiError && err.status === 409 ? 'Kullanıcı zaten proje üyesi.'
        : err instanceof ApiError && err.status === 403 ? 'Üyeleri değiştirme yetkin yok.'
        : err instanceof Error ? err.message : 'Üyelik işlemi tamamlanamadı.');
    } finally {
      setBusy(false);
    }
  }
  return <Card>
    <h2>Proje üyeleri</h2>
    {members.length ? <ul>{members.map(member => <li key={member.id}>
      {member.name} ({member.email}) <Button type="button" className="secondary" disabled={busy}
        aria-label={`${member.name} adlı üyeyi çıkar`} onClick={() => void update(member.id, true)}>Çıkar</Button>
    </li>)}</ul> : <p>Henüz proje üyesi yok.</p>}
    {loading && <p role="status">Kullanıcılar yükleniyor…</p>}
    {error && <p role="alert" className="alert">{error}</p>}
    {!loading && <form onSubmit={event => {
      event.preventDefault();
      if (!busy && candidates.some(user => String(user.id) === selected)) void update(Number(selected), false);
    }}>
      <label className="field"><span>Eklenecek kullanıcı</span><select value={selected} disabled={busy || !candidates.length}
        onChange={event => setSelected(event.target.value)}>
        <option value="">{candidates.length ? 'Kullanıcı seç' : 'Eklenebilecek kullanıcı yok'}</option>
        {candidates.map(user => <option key={user.id} value={user.id}>{user.name} ({user.email})</option>)}
      </select></label>
      <Button type="submit" disabled={busy || !selected}>{busy ? 'Kaydediliyor…' : 'Üye ekle'}</Button>
    </form>}
  </Card>;
}
