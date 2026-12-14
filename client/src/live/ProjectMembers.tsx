import { useEffect, useState, type FormEvent } from 'react';
import { ApiError, apiRequest, validUser } from '../api';
import { Button, Card } from '../components';
import { Modal } from '../workspace/Modal';
import { list, type Member } from './taskApi';

function membershipError(error: unknown) {
  if (error instanceof ApiError && error.status === 409) {
    return 'Bu kullanıcı zaten projeye üye. Üye listesini yenileyip başka bir kullanıcı seçebilirsin.';
  }
  return error instanceof Error ? error.message : 'Üyelik işlemi tamamlanamadı.';
}

function AddMember({members, busy, error, onClose, onAdd}: {
  members: Member[]; busy: boolean; error: string;
  onClose: () => void; onAdd: (userId: number) => void;
}) {
  const [users, setUsers] = useState<Member[] | null>(null);
  const [loadError, setLoadError] = useState('');
  const [version, setVersion] = useState(0);
  const [selected, setSelected] = useState('');
  useEffect(() => {
    const controller = new AbortController();
    apiRequest<unknown>('/users', {auth: true, signal: controller.signal})
      .then(result => list(result, user => {
        if (!validUser(user)) throw new Error('Kullanıcı listesi okunamadı.');
        return {id: user.id, name: user.name};
      }))
      .then(result => { if (!controller.signal.aborted) setUsers(result); })
      .catch(err => { if (!controller.signal.aborted) setLoadError(membershipError(err)); });
    return () => controller.abort();
  }, [version]);
  const memberIds = new Set(members.map(member => member.id));
  const candidates = users?.filter(user => !memberIds.has(user.id)) ?? [];
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const candidate = candidates.find(user => String(user.id) === selected);
    if (candidate && !busy) onAdd(candidate.id);
  }
  return <Modal title="Üye ekle" onClose={onClose}>
    <form onSubmit={submit} aria-busy={busy || (!users && !loadError)}>
      {!users && !loadError && <p role="status">Kullanıcılar yükleniyor…</p>}
      {loadError && <>
        <p className="alert" role="alert">{loadError}</p>
        <Button type="button" onClick={() => { setLoadError(''); setVersion(v => v + 1); }}>Tekrar dene</Button>
      </>}
      {users && !candidates.length && <p>Eklenebilecek kullanıcı yok.</p>}
      {candidates.length > 0 && <label className="field"><span>Kullanıcı</span>
        <select value={selected} disabled={busy} onChange={event => setSelected(event.target.value)} required>
          <option value="">Bir kullanıcı seç</option>
          {candidates.map(user => <option key={user.id} value={user.id}>{user.name} (#{user.id})</option>)}
        </select>
      </label>}
      {error && <p className="alert" role="alert">{error}</p>}
      <div className="form-actions">
        <Button type="button" className="secondary" onClick={onClose} disabled={busy}>Vazgeç</Button>
        <Button type="submit" disabled={busy || !selected}>{busy ? 'Ekleniyor…' : 'Üyeyi ekle'}</Button>
      </div>
    </form>
  </Modal>;
}

export function ProjectMembers({projectId, members, canManage, onChanged, onReload}: {
  projectId: number; members: Member[]; canManage: boolean;
  onChanged: (notice: string) => void; onReload: () => void;
}) {
  const [action, setAction] = useState<'add' | Member | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  function open(next: 'add' | Member) { setError(''); setAction(next); }
  function close() { if (!busy) setAction(null); }

  async function change(userId: number, adding: boolean) {
    if (!canManage || busy) return;
    setError('');
    setBusy(true);
    const path = '/projects/' + projectId + '/members';
    try {
      await apiRequest(adding ? path : path + '/' + userId, {
        auth: true,
        method: adding ? 'POST' : 'DELETE',
        ...(adding ? {body: {userId}} : {}),
        expectData: false,
      });
      setAction(null);
      onChanged(adding ? 'Üye eklendi.' : 'Üye projeden çıkarıldı.');
    } catch (err) {
      setError(membershipError(err));
    } finally {
      setBusy(false);
    }
  }

  return <Card className="project-members">
    <h2>Proje üyeleri</h2>
    {members.length ? <ul className="project-members-list">
      {members.map(member => <li key={member.id}>
        <span>{member.name}</span>
        {canManage && <Button type="button" className="secondary" aria-label={member.name + ' adlı üyeyi çıkar'} onClick={() => open(member)}>Çıkar</Button>}
      </li>)}
    </ul> : <p>Henüz proje üyesi yok.</p>}
    {canManage && <>
      <div className="form-actions">
        <Button type="button" onClick={() => open('add')}>Üye ekle</Button>
        <Button type="button" className="secondary" onClick={onReload}>Üye listesini yenile</Button>
      </div>
      {action === 'add' && <AddMember members={members} busy={busy} error={error} onClose={close} onAdd={id => void change(id, true)} />}
      {action && action !== 'add' && <Modal title="Üyeyi projeden çıkar" onClose={close}>
        <p>{action.name} adlı üyeyi projeden çıkarmak istiyor musun?</p>
        {error && <p className="alert" role="alert">{error}</p>}
        <div className="form-actions">
          <Button type="button" className="secondary" onClick={close} disabled={busy}>Vazgeç</Button>
          <Button type="button" onClick={() => void change(action.id, false)} disabled={busy}>{busy ? 'Çıkarılıyor…' : 'Üyeyi çıkar'}</Button>
        </div>
      </Modal>}
    </>}
  </Card>;
}
