#!/usr/bin/env python3
"""Nhập dữ liệu phát âm dạng văn bản (nghĩa, IPA, chia nhịp, trọng âm, mẹo âm khó) cho các từ trong bài học.
Chỉ THÊM từ còn thiếu trong data/pronunciation.json, không ghi đè mục đã có. Không tạo audio (audio: null).
Phiên âm `ph` lấy từ espeak-ng (qua kokoro-onnx), người biên soạn chỉ chia nhịp và sửa ở bảng OVERRIDE.
Mục `kind: "vi-name"` là tên riêng tiếng Việt: không đưa hướng dẫn phát âm tiếng Anh."""
import json, re, os, sys
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
JS = os.path.join(ROOT, 'data', 'pronunciation.json')

VI = {}
def v(s):
    for line in s.strip().split('\n'):
        k, m = line.split('=', 1); VI[k.strip()] = m.strip()
v("""a=một (mạo từ đứng trước danh từ số ít)
about=về; khoảng
after=sau; sau khi
am=là (đi với I)
an=một (đứng trước nguyên âm)
and=và
anna=Anna (tên người)
any=bất kỳ, nào
are=là (dạng của be)
aren't=không phải, không là (are not)
at=ở, tại, lúc
bag=cái túi, cặp
bathroom=phòng tắm, nhà vệ sinh
bed=cái giường
ben=Ben (tên người)
best=tốt nhất
book=quyển sách
books=những quyển sách
boy=cậu bé, con trai
british=thuộc Anh, người Anh
brothers=các anh/em trai
business=kinh doanh, công việc buôn bán
but=nhưng
can=có thể
can't=không thể
canada=Canada
chair=cái ghế
chairs=những cái ghế
child=đứa trẻ
children=những đứa trẻ
city=thành phố
class=lớp học
classroom=phòng học
come=đến
could=có thể (lịch sự hơn can)
course=khóa học
cup=cái cốc
day=ngày
do=làm; trợ động từ trong câu hỏi
don't=không (do not)
down=xuống
eight=số 8
eighteen=số 18
everyone=mọi người
father=bố, cha
nationality=quốc tịch
excuse=xin lỗi, xin phép (Excuse me)
fifteenth=thứ mười lăm
fifth=thứ năm (số thứ tự)
find=tìm thấy
fine=ổn, khỏe
first=đầu tiên, thứ nhất
five=số 5
for=cho; để; trong (khoảng thời gian)
forty=số 40
four=số 4
fourth=thứ tư
free=rảnh, còn trống; miễn phí
friend=bạn
friendly=thân thiện
friends=những người bạn
from=từ; đến từ
funny=hài hước, buồn cười
girl=cô bé, con gái
glasses=kính mắt
go=đi
good=tốt
grandfather=ông (nội/ngoại)
grandmother=bà (nội/ngoại)
great=tuyệt vời
h=chữ cái H
hair=tóc
half=một nửa; rưỡi
hanoi=Hà Nội
hard=khó; chăm chỉ
has=có (dùng với he/she/it)
have=có
he=anh ấy, ông ấy
he's=anh ấy là, anh ấy đang (he is)
help=giúp; sự giúp đỡ
helps=giúp (dùng với he/she/it)
her=cô ấy (của cô ấy, cô ấy ở vị trí tân ngữ)
here=ở đây
hi=xin chào (thân mật)
his=của anh ấy
home=nhà
how=như thế nào; bao nhiêu
i=tôi
i'm=tôi là (I am)
in=trong, ở
interesting=thú vị
is=là
isn't=không phải là (is not)
it=nó
it's=nó là (it is)
japan=Nhật Bản
japanese=tiếng Nhật; người Nhật
join=tham gia
just=chỉ; vừa mới
key=chìa khóa
keys=những chiếc chìa khóa
kind=tốt bụng; loại
kitchen=nhà bếp
know=biết
l=chữ cái L
lamp=cái đèn
learning=việc học
like=thích; giống
little=nhỏ; một chút
live=sống, ở
london=Luân Đôn
long=dài
look=nhìn
m=chữ cái M
man=người đàn ông
many=nhiều
march=tháng Ba
may=tháng Năm; có thể (xin phép)
me=tôi (tân ngữ)
meet=gặp
moment=một lúc, khoảnh khắc
mother=mẹ
much=nhiều (không đếm được)
my=của tôi
n=chữ cái N
name=tên
need=cần
new=mới
nice=tốt đẹp, dễ chịu
night=đêm, buổi tối
nine=số 9
no=không
not=không
now=bây giờ
nurse=y tá
o'clock=giờ (đúng)
of=của
office=văn phòng
oh=ồ, à
ok=được, ổn
old=già; cũ; (số) tuổi
on=trên; vào (ngày)
one=số 1, một
only=chỉ, duy nhất
open=mở
or=hoặc
over=ở phía trên; bên kia
past=quá (giờ); đã qua
pen=cái bút
phone=điện thoại
photo=bức ảnh
please=làm ơn, xin vui lòng
problem=vấn đề
quiet=yên lặng; ít nói
really=thật sự
right=đúng; bên phải
room=phòng
sara=Sara (tên người)
seat=chỗ ngồi
see=thấy; gặp
seven=số 7
she=cô ấy
she's=cô ấy là (she is)
short=thấp; ngắn
show=cho xem
shy=nhút nhát
sisters=các chị/em gái
sit=ngồi
six=số 6
slower=chậm hơn
sounds=âm thanh; nghe có vẻ
speak=nói
spell=đánh vần
starts=bắt đầu (dùng với he/she/it)
students=các học sinh, sinh viên
study=học; nghiên cứu
sure=chắc chắn
table=cái bàn
talking=đang nói chuyện
tall=cao
ten=số 10
thank=cảm ơn
thanks=cảm ơn
that=đó, kia; rằng
that's=đó là (that is)
the=(mạo từ xác định) cái, những … đã biết
there=ở đó; có (there is/are)
these=những cái này
they=họ
they're=họ là (they are)
this=cái này
those=những cái kia
three=số 3
time=thời gian; giờ
tired=mệt
to=đến; để
today=hôm nay
tom=Tom (tên người)
tom's=của Tom; Tom là
too=cũng; quá
tuesday=thứ Ba
twelve=số 12
two=số 2
umbrella=cái ô, cái dù
under=dưới
university=đại học
very=rất
vietnam=Việt Nam
vietnamese=tiếng Việt; người Việt
wait=đợi
was=đã là (quá khứ của is/am)
we=chúng tôi, chúng ta
we're=chúng tôi là (we are)
wears=mặc, đeo (dùng với he/she/it)
what=gì, cái gì
what's=… là gì (what is)
when=khi nào
where=ở đâu
which=nào, cái nào
who=ai
why=tại sao
window=cửa sổ
with=với, cùng
woman=người phụ nữ
work=làm việc; công việc
working=đang làm việc
works=làm việc (dùng với he/she/it)
write=viết
years=năm; tuổi
yes=vâng, có
you=bạn
you're=bạn là (you are)
your=của bạn
yours=của bạn (đại từ)
zero=số không""")

VI_NAMES = {  # tên riêng tiếng Việt: đọc theo tiếng Việt
 'chi': 'Chi (tên người Việt, trong Ho Chi Minh City)', 'da': 'Đà (trong Đà Nẵng)', 'ho': 'Hồ (trong Hồ Chí Minh)', 'hoa': 'Hoa (tên người Việt)',
 'hue': 'Huế (thành phố ở Việt Nam)', 'lan': 'Lan (tên người Việt)', 'mai': 'Mai (tên người Việt)', 'minh': 'Minh (tên người Việt)',
 'nam': 'Nam (tên người Việt)', 'nang': 'Nẵng (trong Đà Nẵng)'}

# Chia nhịp: từ -> (chữ chia bằng dấu chấm, phiên âm chia bằng dấu chấm). Từ không có ở đây là 1 nhịp.
SPLIT = {
 'about': ('a.bout', 'ɐ.bˈaʊt'), 'after': ('af.ter', 'ˈæf.tɚ'), 'anna': ('an.na', 'ˈæn.ə'), 'any': ('an.y', 'ˈɛ.ni'),
 'bathroom': ('bath.room', 'bˈæθ.ɹuːm'), 'british': ('brit.ish', 'bɹˈɪ.ɾɪʃ'), 'brothers': ('broth.ers', 'bɹˈʌð.ɚz'), 'business': ('busi.ness', 'bˈɪz.nəs'),
 'canada': ('can.a.da', 'kˈæ.nə.də'), 'children': ('chil.dren', 'tʃˈɪl.dɹən'), 'city': ('ci.ty', 'sˈɪ.ɾi'), 'classroom': ('class.room', 'klˈæs.ɹuːm'),
 'eighteen': ('eigh.teen', 'ˌeɪ.tˈiːn'), 'everyone': ('ev.ery.one', 'ˈɛv.ɹɪ.wˌʌn'), 'excuse': ('ex.cuse', 'ɛk.skjˈuːs'), 'father': ('fa.ther', 'fˈɑː.ðɚ'),
 'fifteenth': ('fif.teenth', 'fɪf.tˈiːnθ'), 'forty': ('for.ty', 'fˈɔːɹ.ɾi'), 'friendly': ('friend.ly', 'fɹˈɛnd.li'), 'funny': ('fun.ny', 'fˈʌ.ni'),
 'glasses': ('glass.es', 'ɡlˈæs.ᵻz'), 'grandfather': ('grand.fa.ther', 'ɡɹˈænd.fɑː.ðɚ'), 'grandmother': ('grand.mo.ther', 'ɡɹˈænd.mʌ.ðɚ'), 'hanoi': ('ha.noi', 'hæ.nˈɔɪ'),
 'interesting': ('in.teres.ting', 'ˈɪn.tɹɛs.tɪŋ'), "isn't": ("is.n't", 'ˈɪz.ənt'), 'japan': ('ja.pan', 'dʒə.pˈæn'), 'japanese': ('jap.a.nese', 'dʒˌæ.pə.nˈiːz'),
 'kitchen': ('kitch.en', 'kˈɪtʃ.ən'), 'learning': ('learn.ing', 'lˈɜːn.ɪŋ'), 'little': ('lit.tle', 'lˈɪ.ɾəl'), 'london': ('lon.don', 'lˈʌn.dən'),
 'many': ('man.y', 'mˈɛ.ni'), 'moment': ('mo.ment', 'mˈoʊ.mənt'), 'mother': ('moth.er', 'mˈʌð.ɚ'), 'nationality': ('na.tio.nal.i.ty', 'nˌæ.ʃə.nˈæ.lᵻ.ɾi'),
 "o'clock": ("o'.clock", 'ə.klˈɑːk'), 'office': ('of.fice', 'ˈɑː.fɪs'), 'ok': ('o.k', 'ˌoʊ.kˈeɪ'), 'only': ('on.ly', 'ˈoʊn.li'),
 'open': ('o.pen', 'ˈoʊ.pən'), 'over': ('o.ver', 'ˈoʊ.vɚ'), 'photo': ('pho.to', 'fˈoʊ.ɾoʊ'), 'problem': ('prob.lem', 'pɹˈɑːb.ləm'),
 'quiet': ('qui.et', 'kwˈaɪ.ət'), 'really': ('real.ly', 'ɹˈiː.li'), 'sara': ('sa.ra', 'sˈɛ.ɹə'), 'seven': ('sev.en', 'sˈɛ.vən'),
 'sisters': ('sis.ters', 'sˈɪs.tɚz'), 'slower': ('slow.er', 'slˈoʊ.ɚ'), 'students': ('stu.dents', 'stˈuː.dənts'), 'study': ('stud.y', 'stˈʌ.di'),
 'table': ('ta.ble', 'tˈeɪ.bəl'), 'talking': ('talk.ing', 'tˈɔːk.ɪŋ'), 'today': ('to.day', 'tə.dˈeɪ'), 'tuesday': ('tues.day', 'tˈuːz.deɪ'),
 'umbrella': ('um.brel.la', 'ʌm.bɹˈɛ.lə'), 'under': ('un.der', 'ˈʌn.dɚ'), 'university': ('u.ni.ver.si.ty', 'jˌuː.nɪ.vˈɜː.sᵻ.ɾi'), 'very': ('ve.ry', 'vˈɛ.ɹi'),
 'vietnam': ('vi.et.nam', 'vˌiː.ət.nˈɑːm'), 'vietnamese': ('vi.et.na.mese', 'vˌiː.ɛt.nə.mˈiːz'), 'window': ('win.dow', 'wˈɪn.doʊ'), 'woman': ('wo.man', 'wˈʊ.mən'),
 'working': ('work.ing', 'wˈɜːk.ɪŋ'), 'zero': ('ze.ro', 'zˈɪ.ɹoʊ'),
}
# Sửa phiên âm một nhịp cho đúng giọng Anh-Mỹ hoặc đúng dạng dùng trong bài (espeak đọc khác)
ONE = {'a': 'ə', 'on': 'ˈɑːn', 'long': 'lˈɔːŋ', "they're": 'ðɛɹ', 'one': 'wˈʌn', 'what': 'wˈʌt', "what's": 'wˈʌts', 'when': 'wˈɛn', 'but': 'bˈʌt'}

def ph2ipa(ph):
    s = re.sub('[ˈˌ]', '', ph).replace('ᵻ', 'ɪ').replace('ɐ', 'ə').replace('ɜː', 'ɜːr').replace('ɹ', 'r').replace('ɾ', 't')
    return s

# Mẹo tạo âm khó (tiếng Việt). Mỗi mẹo gắn với một âm hoặc tình huống, chọn tối đa 3 mẹo cho mỗi từ.
TIPS = [
 ('θ', '/θ/ (th vô thanh)', 'Đặt đầu lưỡi giữa hai hàm răng, thổi hơi ra nhẹ, dây thanh không rung. Đừng đọc thành “t”, “s” hay “th” của tiếng Việt.'),
 ('ð', '/ð/ (th hữu thanh)', 'Vị trí lưỡi giống /θ/ (đầu lưỡi giữa hai hàm răng) nhưng cổ họng rung. Đặt tay lên cổ để cảm nhận. Đừng đọc thành “đ” hay “d”.'),
 ('ɹ', '/r/', 'Cong nhẹ lưỡi lên, đầu lưỡi không chạm vòm miệng, môi hơi chu tròn. Không rung lưỡi như “r” tiếng Việt miền Nam.'),
 ('ŋ', '/ŋ/ (ng cuối từ)', 'Gốc lưỡi chạm vòm mềm, hơi đi qua mũi như “ng” trong “sáng”. Không thêm âm “g” rõ ở cuối.'),
 ('ʃ', '/ʃ/ (sh)', 'Chu môi nhẹ, lưỡi hơi lùi, hơi thoát ra liên tục như tiếng “suỵt”. Khác với “x” hay “s” tiếng Việt.'),
 ('tʃ', '/tʃ/ (ch)', 'Bật hơi mạnh hơn “ch” tiếng Việt và hơi chu môi. Lưỡi áp vòm trên rồi bật ra.'),
 ('dʒ', '/dʒ/ (j, g mềm)', 'Giống /tʃ/ nhưng cổ họng rung. Lưỡi áp vòm trên rồi bật ra, môi hơi chu.'),
 ('æ', '/æ/', 'Há miệng rộng hơn khi nói “e”, hạ hàm dưới xuống, âm nằm giữa “a” và “e”. Đừng đọc thành “e” thuần.'),
 ('v', '/v/', 'Răng trên chạm nhẹ môi dưới, hơi đi qua khe nhỏ, cổ họng rung. Đừng đọc thành “d” hay “b”.'),
 ('w', '/w/', 'Chu môi tròn như khi nói “u”, rồi mở nhanh sang nguyên âm sau. Không để răng chạm môi như /v/.'),
 ('z', '/z/', 'Vị trí giống “s” nhưng cổ họng rung. Đặt tay lên cổ để cảm nhận tiếng vo vo.'),
 ('ɜː|ɚ', '/ɜːr/, /ɚ/', 'Cong nhẹ lưỡi lên khi đọc nguyên âm, không đọc thành “ơ” thuần. Âm này nghe như có “r” nhẹ chạy theo.'),
 ('ʊ', '/ʊ/', 'Ngắn và lỏng hơn “u” tiếng Việt, môi chu nhẹ. Từ “book”, “good” không đọc kéo dài.'),
 ('ɪ', '/ɪ/', 'Ngắn, lỏng, môi thả lỏng. Khác với /iː/ dài và căng (sit khác seat). Đừng kéo dài thành “i” tiếng Việt.'),
 ('iː', '/iː/', 'Kéo dài, môi kéo ngang như cười nhẹ. Dài hơn nhiều so với /ɪ/.'),
 ('CLUSTER', 'Cụm phụ âm đầu từ', 'Đọc liền các phụ âm ở đầu từ, không chèn thêm nguyên âm giữa chúng (ví dụ “st” không thành “xờ-t”).'),
 ('FINAL', 'Phụ âm cuối', 'Tiếng Anh phát âm rõ phụ âm cuối (t, d, k, p, s, z…). Đừng bỏ âm cuối như khi nói nhanh tiếng Việt, vì nhiều từ chỉ khác nhau ở âm cuối.'),
 ('ə', '/ə/ (âm yếu)', 'Nguyên âm rất nhẹ và ngắn ở nhịp không nhấn, đọc lướt. Nhấn mạnh nhịp có dấu ˈ, còn nhịp này chỉ chạm nhẹ.'),
]
def tips_for(ph_all, word):
    p = re.sub('[ˈˌ.]', '', ph_all).replace('ᵻ', 'ɪ')
    for dip in ('aɪ', 'aʊ', 'eɪ', 'oʊ', 'ɔɪ'): p = p.replace(dip, '@')
    p = p.replace('tʃ', 'C').replace('dʒ', 'J')
    def has(k):
        if k == 'tʃ': return 'C' in p
        if k == 'dʒ': return 'J' in p
        if k == 'CLUSTER': return bool(re.match('^(?:[sʃ]?[ptkbdɡfθ][ɹlw]|s[ptkmnlw]|tw|kw|[bdɡfkpθ]ɹ|ʃɹ|[bɡkfpsθ]l)', p))
        if k == 'FINAL': return bool(re.search('[tdkpszʃvfCJ]$', p))
        return any(x in p for x in k.split('|'))
    found = [{'sound': t, 'text': x} for k, t, x in TIPS if has(k)]
    soft = ('Phụ âm cuối', '/ə/ (âm yếu)', 'Cụm phụ âm đầu từ', '/ɪ/', '/ʊ/', '/iː/')
    hard = [t for t in found if t['sound'] not in soft]; rest = [t for t in found if t['sound'] in soft]
    return (hard + rest)[:3]


# Chữ để bộ đọc (Web Speech API) phát âm từng nhịp: syllables[i].say. Chữ hiển thị là text của nhịp.
# `say` là cách viết giúp bộ đọc tiếng Anh đọc đúng nhịp đó (ví dụ "mun" cho "Mon", "fam-ih-lee" cho "fam-i-ly").
# Đây chỉ là dữ liệu khai báo sẵn; Web Speech API không tự chia từ. Chưa nghe thử trên nhiều trình duyệt nên verified=false.
SPEECH = {
 'different': 'dif runt', 'hello': 'heh low', 'morning': 'mor ning', 'afternoon': 'af ter noon', 'goodbye': 'good bye', 'family': 'fam ih lee',
 'brother': 'bruth er', 'sister': 'sis ter', 'teacher': 'teach er', 'student': 'stoo dent', 'english': 'ing glish', 'monday': 'mun day',
 'birthday': 'birth day', 'number': 'num ber', 'thirteen': 'thir teen', 'thirty': 'thir tee', 'twenty': 'twen tee', 'welcome': 'wel come',
 'repeat': 'rih peat', 'sorry': 'sah ree', 'slowly': 'slow lee', 'understand': 'un der stand', 'tomorrow': 'tuh mar row', 'because': 'bih cuz', 'again': 'uh gen',
 'after': 'af ter', 'anna': 'an nah', 'bathroom': 'bath room', 'classroom': 'class room', 'friendly': 'friend lee', 'glasses': 'glass iz',
 'grandfather': 'grand fah ther', 'grandmother': 'grand muh ther', 'kitchen': 'kitch en', 'learning': 'learn ing', 'london': 'lun dun', 'moment': 'mo ment',
 'mother': 'muth er', 'only': 'own lee', 'open': 'oh pen', 'over': 'oh ver', 'photo': 'foh toh', 'problem': 'prob lem', 'seven': 'sev en',
 'sisters': 'sis ters', 'students': 'stoo dents', 'table': 'tay bull', 'talking': 'talk ing', 'today': 'tuh day', 'tuesday': 'tooz day', 'under': 'un der',
 'window': 'win doh', 'working': 'work ing', 'eighteen': 'eigh teen', 'forty': 'for tee', 'funny': 'fun nee', 'city': 'sit ee', 'little': 'lit tull',
 'many': 'men ee', 'very': 'vair ee', 'zero': 'zeer oh', 'really': 'reel ee', 'umbrella': 'um brel uh', 'excuse': 'ex cuse', 'father': 'fah ther',
 'canada': 'can uh duh', 'british': 'brit ish', 'brothers': 'bruth ers', 'business': 'biz ness', 'children': 'chil dren', 'hanoi': 'hah noy',
 'nationality': 'nash uh nal ih tee', 'about': 'uh bout', 'any': 'eh nee', 'ok': 'oh kay', 'woman': 'wuh mun', 'japan': 'juh pan', 'japanese': 'jap uh neez', 'office': 'off iss', 'quiet': 'kwy et', 'slower': 'slow er', 'study': 'stud ee',
 'vietnam': 'vee et nahm', 'vietnamese': 'vee et nuh meez', 'university': 'yoo nih ver sih tee', 'fifteenth': 'fif teenth', 'everyone': 'ev ree wun',
 'interesting': 'in tres ting', "isn't": 'iz unt', "o'clock": 'uh clock', 'sara': 'sair uh',
}

APPROX = {  # cách đọc gần đúng bằng tiếng Việt, chỉ để gợi ý. Chữ HOA là nhịp nhấn.
 'different': 'đíf-rần(t)', 'hello': 'hơ-LÂU', 'morning': 'MÓC-nình', 'afternoon': 'ép-tơ-NÚN', 'goodbye': 'gút-BAI', 'family': 'FÉM-mơ-li',
 'brother': 'BRÓ-đờ', 'sister': 'XÍT-tờ', 'teacher': 'TÍ-chờ', 'student': 'XTU-đần(t)', 'english': 'ÍNG-glịsh', 'monday': 'MÂN-đây',
 'birthday': 'BỚT-đây', 'number': 'NÂM-bờ', 'thirteen': 'thớ-TÍN', 'thirty': 'THỚ-ti', 'twenty': 'TOEN-ti', 'welcome': 'OEN-kâm',
 'repeat': 'ri-PÍT', 'sorry': 'XÁ-ri', 'slowly': 'XLÔU-li', 'understand': 'ân-đờ-XTEN(d)', 'tomorrow': 'tờ-MÁ-rôu', 'because': 'bi-CÁZ', 'again': 'ờ-GEN'}

def main():
    d = json.load(open(JS, encoding='utf-8')); words = json.load(open('/tmp/words.json')) if os.path.exists('/tmp/words.json') else []
    esp = {}
    try:
        from kokoro_onnx import Kokoro
        k = Kokoro(sys.argv[1], sys.argv[2]); esp = lambda w: k.tokenizer.phonemize(w, 'en-us')
    except Exception as e: print('Cần kokoro-onnx và 2 đường dẫn model/voices:', e); sys.exit(1)
    added = 0; missing = []
    for w in words:
        if w in d['words']: continue
        if w in VI_NAMES:
            d['words'][w] = {'word': w, 'kind': 'vi-name', 'vi': VI_NAMES[w], 'note': 'Tên riêng tiếng Việt: đọc theo tiếng Việt, không áp dụng hướng dẫn phát âm tiếng Anh.', 'audio': None}; added += 1; continue
        if w not in VI: missing.append(w); continue
        if w in SPLIT: ortho, ph = SPLIT[w]; to = ortho.split('.'); pp = ph.split('.')
        else:
            to = [w]; pp = [ONE.get(w) or esp(w)]
        if len(to) != len(pp): print('SAI số nhịp', w); sys.exit(1)
        ps = [i for i, x in enumerate(pp) if 'ˈ' in x]
        stress = ps[0] if ps else 0
        sec = [i for i, x in enumerate(pp) if 'ˌ' in x and i != stress]
        e = {'word': w, 'vi': VI[w], 'accent': 'en-US', 'syllables': [{'text': t, 'ipa': ph2ipa(p), 'ph': p} for t, p in zip(to, pp)], 'stress': stress}
        if sec: e['secondary_stress'] = sec[0]
        tp = tips_for(''.join(pp), w)
        if tp: e['tips'] = tp
        if len(pp) == 1: e['monosyllable'] = True
        e['data_check'] = 'espeak-derived'; e['audio_review'] = 'none'; e['audio'] = None
        d['words'][w] = e; added += 1
    # mẹo âm khó (sinh tự động từ phiên âm) và cách đọc gần đúng cho 25 từ đã có audio
    for w, e in d['words'].items():
        if e.get('syllables'):
            tp = tips_for(''.join(s['ph'] for s in e['syllables']), w)
            if tp: e['tips'] = tp
            else: e.pop('tips', None)
        if w in APPROX and e.get('data_check') == 'cross-checked': e['vi_approx'] = APPROX[w]
    for w, say in SPEECH.items():
        e = d['words'].get(w)
        if not e or not e.get('syllables'): print('SPEECH: không có dữ liệu cho', w); sys.exit(1)
        parts = say.split()
        if len(parts) != len(e['syllables']): print('SPEECH: sai số nhịp', w); sys.exit(1)
        for sy, t in zip(e['syllables'], parts): sy['say'] = t   # chữ để bộ đọc phát âm nhịp đó
        e.pop('speech', None)
    if missing: print('THIẾU nghĩa cho:', missing); sys.exit(1)
    json.dump(d, open(JS, 'w', encoding='utf-8'), ensure_ascii=False, indent=1); open(JS, 'a').write('\n')
    print('Đã thêm', added, 'mục; tổng', len(d['words']))
main()
