create temporary table new_profiles (slug text primary key, name text, pos_group text, pos text) on commit drop;
insert into new_profiles values
  ('emiliano-martinez', 'Emiliano Martinez', 'goalkeeper', 'Goalkeeper'),
  ('filip-jorgensen', 'Filip Jorgensen', 'goalkeeper', 'Goalkeeper'),
  ('ted-curd', 'Ted Curd', 'goalkeeper', 'Goalkeeper'),
  ('max-merrick', 'Max Merrick', 'goalkeeper', 'Goalkeeper'),
  ('hudson-sands', 'Hudson Sands', 'goalkeeper', 'Goalkeeper'),
  ('axel-disasi', 'Axel Disasi', 'defender', 'Centre-back'),
  ('genesis-antwi', 'Genesis Antwi', 'defender', 'Right-back/Wing-back'),
  ('harrison-murray-campbell', 'Harrison Murray-Campbell', 'defender', 'Defender'),
  ('ishe-samuels-smith', 'Ishe Samuels-Smith', 'defender', 'Centre-back/left-back'),
  ('caleb-wiley', 'Caleb Wiley', 'defender', 'Left-back'),
  ('kaiden-wilson', 'Kaiden Wilson', 'defender', 'Defender'),
  ('kiano-dyer', 'Kiano Dyer', 'midfielder', 'Midfielder'),
  ('ollie-harrison', 'Ollie Harrison', 'midfielder', 'Midfielder'),
  ('alejandro-garnacho', 'Alejandro Garnacho', 'forward', 'Winger'),
  ('ryan-kavuma-mcqueen', 'Ryan Kavuma-McQueen', 'forward', 'Winger'),
  ('jesse-derry', 'Jesse Derry', 'forward', 'Winger'),
  ('shumaira-mheuka', 'Shumaira Mheuka', 'forward', 'Forward'),
  ('dujuan-richards', 'Dujuan Richards', 'forward', 'Forward'),
  ('dastan-satpayev', 'Dastan Satpayev', 'forward', 'Forward'),
  ('shaun-wade', 'Shaun Wade', 'forward', 'Winger');

insert into public.people (slug, display_name, visibility)
select slug, name, 'public' from new_profiles;

with added as (
  insert into public.sources (publisher,url,retrieved_at,visibility)
  select 'Chelsea FC','https://www.chelseafc.com/en/teams/profile/' || slug,now(),'public'
  from new_profiles returning id,url
)
insert into public.player_profiles (person_id,position_group,primary_position,source_id,visibility,nationality,date_of_birth,height_cm)
select p.id,n.pos_group,n.pos,a.id,'public',
  case when n.slug='emiliano-martinez' then 'Argentinian' end,
  case when n.slug='emiliano-martinez' then date '1992-09-02' end,
  case when n.slug='emiliano-martinez' then 195 end
from new_profiles n join public.people p using(slug)
join added a on a.url='https://www.chelseafc.com/en/teams/profile/' || n.slug;

with snapshot(slug,status,num,destination) as (values
  ('emiliano-martinez', 'first_team', 1, null),
  ('teddy-sharman-lowe', 'first_team', 28, null),
  ('mike-penders', 'first_team', 39, null),
  ('gabriel-slonina', 'first_team', 44, null),
  ('marco-palestra', 'first_team', 2, null),
  ('wesley-fofana', 'first_team', 3, null),
  ('maxence-lacroix', 'first_team', 5, null),
  ('levi-colwill', 'first_team', 6, null),
  ('jorrel-hato', 'first_team', 21, null),
  ('reece-james', 'first_team', 24, null),
  ('malo-gusto', 'first_team', 27, null),
  ('pep-chavarria', 'first_team', 29, null),
  ('aaron-anselmino', 'first_team', 30, null),
  ('josh-acheampong', 'first_team', 34, null),
  ('olutayo-subuloye', 'first_team', 37, null),
  ('valentin-barco', 'first_team', 4, null),
  ('jordan-henderson', 'first_team', 14, null),
  ('moises-caicedo', 'first_team', 25, null),
  ('reggie-watson', 'first_team', 31, null),
  ('mahdi-nicoll-jazuli', 'first_team', 32, null),
  ('romeo-lavia', 'first_team', 45, null),
  ('pedro-neto', 'first_team', 7, null),
  ('joao-pedro', 'first_team', 9, null),
  ('cole-palmer', 'first_team', 10, null),
  ('jamie-gittens', 'first_team', 11, null),
  ('morgan-rogers', 'first_team', 17, null),
  ('danny-welbeck', 'first_team', 18, null),
  ('emmanuel-emegha', 'first_team', 22, null),
  ('geovany-quenda', 'first_team', 23, null),
  ('estevao', 'first_team', 41, null),
  ('robert-sanchez', 'loan', null, 'コモ'),
  ('filip-jorgensen', 'loan', null, 'ストラスブール'),
  ('ted-curd', 'loan', null, 'ボレアム・ウッド'),
  ('max-merrick', 'loan', null, 'ハートリプール・ユナイテッド'),
  ('hudson-sands', 'loan', null, 'ダリッジ・ハムレット'),
  ('axel-disasi', 'loan', null, 'クリスタル・パレス'),
  ('mamadou-sarr', 'loan', null, 'レアル・ソシエダ'),
  ('genesis-antwi', 'loan', null, 'ストラスブール'),
  ('benoit-badiashile', 'loan', null, 'ナポリ'),
  ('harrison-murray-campbell', 'loan', null, 'KVコルトレイク'),
  ('ishe-samuels-smith', 'loan', null, 'ノッツ・カウンティ'),
  ('caleb-wiley', 'loan', null, 'プレストン・ノースエンド'),
  ('kaiden-wilson', 'loan', null, 'ロッチデール'),
  ('dario-essugo', 'loan', null, 'ストラスブール'),
  ('reggie-walsh', 'loan', null, 'ウィガン'),
  ('kiano-dyer', 'loan', null, 'チェスターフィールド'),
  ('landon-emenalo', 'loan', null, 'セルティック'),
  ('ollie-harrison', 'loan', null, 'ウィンブルドン'),
  ('mykhailo-mudryk', 'loan', null, 'トッテナム'),
  ('alejandro-garnacho', 'loan', null, 'アストン・ヴィラ'),
  ('ryan-kavuma-mcqueen', 'loan', null, 'ポーツマス'),
  ('jesse-derry', 'loan', null, 'スポルティング'),
  ('shumaira-mheuka', 'loan', null, 'セルティック'),
  ('dujuan-richards', 'loan', null, 'ウィンブルドン'),
  ('dastan-satpayev', 'loan', null, 'バーンリー'),
  ('shaun-wade', 'loan', null, 'ダリッジ・ハムレット'),
  ('tosin-adarabioyo', 'departed', null, 'トッテナム'),
  ('liam-delap', 'departed', null, 'ノッティンガム・フォレスト'),
  ('enzo-fernandez', 'departed', null, 'マンチェスター・シティ'),
  ('marc-guiu', 'departed', null, 'ライプツィヒ'),
  ('nicolas-jackson', 'departed', null, 'アストン・ヴィラ'),
  ('omari-kellyman', 'departed', null, 'ストラスブール')
)
insert into public.chelsea_mens_roster (checked_on,person_id,status,squad_number,destination,source_url)
select date '2026-12-20',p.id,s.status,s.num,s.destination,
  'https://www.chelseafc.com/en/' || case s.status
    when 'first_team' then 'teams/mens-profiles'
    when 'loan' then 'teams/mens-profiles?tab=onLoan'
    else 'news/article/summer-transfers-2026-all-the-chelsea-ins-outs-and-new-contracts-so-far' end
from snapshot s join public.public_people p using(slug);

insert into public.player_transfer_events(person_slug,sequence_no,event_type,period_label,detail,source_url,checked_at,visibility)
values ('emiliano-martinez',1,'arrival','2026年8月','アストン・ヴィラから加入','https://www.chelseafc.com/en/teams/profile/emiliano-martinez','2026-12-20','public');

do $check$
begin
  if (select count(*) from public.chelsea_mens_roster where checked_on='2026-12-20') <> 62
    or (select count(*) from public.player_profiles f join new_profiles n on n.slug=(select slug from public.people where id=f.person_id)) <> 20
  then raise exception 'Incomplete roster snapshot'; end if;
end $check$;
