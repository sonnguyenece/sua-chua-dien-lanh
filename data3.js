/* ===== Bài học, chẩn đoán, câu hỏi, mã lỗi bổ sung ===== */
LS[0][1].find(l=>l.id==='l1').d='x';
LS.splice(1,0,['Máy giặt',[
{id:'g1',d:'g',t:'Máy giặt làm gì trong một mẻ',b:`<p>Chuỗi: chốt cửa → van cấp mở → cảm biến báo đủ nước → motor đảo chiều → xả → vắt. Máy dừng ở bước nào thì kiểm tra điều kiện của bước đó.</p><ul><li>Bo chỉ cho đun và quay khi đã đủ nước, chỉ cho vắt khi đã xả cạn.</li><li>Báo mất cân bằng thường do đồ dồn cục, kê lệch, rồi mới tới giảm chấn, lò xo.</li><li>Trước khi nghiêng máy: rút điện, khóa nước, xả hết nước ở lưới lọc.</li></ul>`,p:'Chạy một mẻ ngắn không đồ, ghi thời điểm từng bước và nghe tiếng van, bơm, motor.',q:['Máy đủ nước nhưng không vắt, trong lồng còn nước. Xem gì trước?',['Phần xả nước','Motor','Bo mạch'],0,'Bo khóa vắt khi còn nước. Thông bơm và lưới lọc trước.']},
{id:'g2',d:'g',t:'Cấp nước, mực nước và xả',b:`<ul><li><b>Van cấp:</b> đo cuộn dây, loại 220 V thường vài kΩ. Có điện mà nước yếu thì rửa lưới lọc đầu van.</li><li><b>Mực nước:</b> tháo ống khí khỏi cảm biến, thổi nhẹ xem có thông. Ống tắc hoặc thủng làm máy báo sai, cấp mãi hoặc tràn.</li><li><b>Bơm xả:</b> mở lưới lọc, xoay cánh bơm bằng tay. Bơm nam châm có cảm giác nấc là bình thường.</li><li><b>Tự chảy hết nước khi đang cấp:</b> đầu ống xả đặt thấp hơn mực nước, gây hút xi phông.</li></ul>`,p:'Vệ sinh lưới lọc van cấp và lưới lọc bơm, đo điện trở cuộn van.',q:['Máy cấp nước mãi không dừng, nước cũng chảy ra ống xả. Nghi gì?',['Van cấp đứt cuộn','Đầu ống xả đặt quá thấp','Motor hỏng'],1,'Nước bị hút ra nên không bao giờ đủ mực. Nâng ống xả đúng độ cao trong sách.']},
{id:'g3',d:'g',t:'Motor, khóa cửa và tiếng ồn',b:`<ul><li><b>Khóa cửa:</b> tiếng tách khi khởi động, sau đó tiếp điểm phải thông. Mở cửa sau khi dừng cần chờ một lúc.</li><li><b>Motor truyền trực tiếp:</b> đo ba cặp pha phải bằng nhau, kiểm tra cảm biến vị trí và giắc.</li><li><b>Motor chổi than:</b> xem chiều dài chổi, cuộn từ trường, đầu đo tốc.</li><li><b>Ù như máy bay khi vắt:</b> xoay lồng bằng tay, lắc lên xuống. Rơ và rào rạo là ổ bi, thường do phớt hở nước.</li></ul>`,p:'Rút điện, xoay lồng bằng tay và lắc thử, ghi lại độ rơ làm mốc.',q:['Ba cặp pha motor đo 9,8 / 9,8 / 4,1 Ω. Kết luận?',['Bình thường','Chập vòng dây','Đứt một pha'],1,'Đứt pha sẽ cho hai cặp hở mạch. Một cặp thấp hẳn là chập vòng.']}]],
['Bình nóng lạnh',[
{id:'n1',d:'n',t:'Cấu tạo và ba lớp bảo vệ',b:`<p>Đây là thiết bị điện dùng khi người ướt, nên phần bảo vệ quan trọng hơn phần làm nóng.</p><ul><li><b>Tiếp đất</b> thật và <b>ELCB</b> cắt cả hai cực. Bấm TEST hằng tháng.</li><li><b>Rơ le nhiệt</b> giữ nhiệt độ, <b>chống quá nhiệt</b> cắt khi rơ le dính.</li><li><b>Van an toàn</b> ở đường lạnh vào, xả khi áp suất vượt mức in trên thân van. Nhỏ giọt lúc đun có thể là bình thường. Không bao giờ bịt van.</li></ul><p>Khi sửa: cắt aptomat cả hai cực, thử hết điện, không ai được tắm. Bình phải đầy nước mới đóng điện.</p>`,p:'Bấm TEST của ELCB, kiểm tra dây tiếp đất từ vỏ bình về tủ điện.',q:['Vừa thay thanh đốt xong, việc nào phải làm trước khi đóng điện?',['Đổ đầy nước tới khi vòi nóng chảy đều','Vặn nhiệt độ lên cao nhất','Tháo ELCB để thử'],0,'Thanh đốt cháy khô chỉ trong thời gian rất ngắn khi không có nước.']},
{id:'n2',d:'n',t:'Đo thanh đốt, rơ le và chống giật',b:`<ul><li>Thanh đốt: R = 220² / P. 1500 W khoảng 32 Ω, 2500 W khoảng 19 Ω.</li><li>Cách điện hai cực ra vỏ bằng megger 500 V: trên 2 MΩ. Đồng hồ thường đo “vô cùng” vẫn có thể rò khi nóng.</li><li>Rơ le nhiệt: thông khi nguội, xoay núm nghe tách. Nút chống quá nhiệt nhảy thì tìm lý do rồi mới bấm lại.</li><li>ELCB nhảy: tháo hai dây thanh đốt. Hết nhảy là thanh đốt rò. Vẫn nhảy thì tách tiếp dây và rơ le.</li></ul>`,p:'Đo điện trở và cách điện thanh đốt, so với máy tính ở mục Đo & tra.',q:['ELCB nhảy sau khi đun 10 phút. Đo Ω hai cực vẫn đúng 19 Ω. Làm gì?',['Thay ELCB','Đo cách điện ra vỏ','Đấu tắt ELCB'],1,'Đúng điện trở chỉ nói dây chưa đứt. Vỏ thanh đốt nứt sẽ rò khi nóng lên.']},
{id:'n3',d:'n',t:'Xả cặn và thay thanh magie',b:`<ol><li>Cắt điện, chờ nước nguội, khóa nước lạnh, mở vòi nóng cho khí vào.</li><li>Xả đáy bình, tháo mặt bích, kéo cụm thanh đốt ra.</li><li>Cạo cặn nhẹ tay, không làm xước vỏ thanh đốt.</li><li>Thanh magie mòn quá khoảng 60% thì thay. Hết magie là ruột bình bắt đầu bị ăn mòn.</li><li>Thay gioăng, siết chéo đều, đổ đầy nước, thử kín, đo cách điện rồi mới đóng điện.</li></ol><p>Nước nhiều cặn thì kiểm tra mỗi năm một lần.</p>`,p:'Bảo dưỡng một bình, chụp thanh magie trước và sau, lưu vào Nhật ký.',q:['Tác dụng chính của thanh magie?',['Làm nước nóng nhanh hơn','Ăn mòn thay cho ruột bình','Lọc cặn'],1,'Magie là cực hy sinh. Vì vậy mòn là đúng, và phải thay định kỳ.']}]]);

Object.assign(DX,{
g1:{d:'g',t:'Không vào nước hoặc vào rất chậm',n:{
s:{q:'Vòi mở, nước ở đầu ống có mạnh không?',h:'Tháo ống cấp, xả vào xô.',a:[['Mạnh','l'],['Yếu','r1']]},
l:{q:'Lưới lọc đầu van có sạch không?',h:'Rút lưới bằng kìm, rửa ngược.',a:[['Sạch','v'],['Bẩn','r2']]},
v:{q:'Lúc cấp nước, van có điện không?',h:'Đo nóng tại giắc van, thường 220 V AC, một số máy dùng 12 V DC.',a:[['Có','r3'],['Không','r4']]},
r1:{r:'Áp lực nước thấp',l:1,f:['Kiểm tra van khóa, lọc tổng, bể trên mái. Cân nhắc bơm tăng áp.']},
r2:{r:'Tắc lưới lọc',l:1,f:['Rửa sạch, lắp lại đủ gioăng, thử rò.']},
r3:{r:'Van cấp hỏng',l:1,f:['Rút điện, đo cuộn van. Hở mạch hoặc có điện mà không mở thì thay cả cụm.']},
r4:{r:'Bo không ra lệnh cấp',l:1,f:['Kiểm tra khóa cửa đã chốt, cảm biến mực nước có báo đầy giả không.','Sau đó mới đo triac trên bo.']}}},
g2:{d:'g',t:'Không xả nước',n:{
s:{q:'Lưới lọc bơm hoặc ống xả có tắc không?',h:'Đặt khay hứng, mở nắp lọc từ từ. Nước giặt nóng phải chờ nguội.',a:[['Có','r1'],['Không','b']]},
b:{q:'Lúc xả, bơm có tiếng kêu không?',h:'Máy cửa trên: nghe motor kéo xả.',a:[['Kêu nhưng không ra nước','r2'],['Im lặng','d']]},
d:{q:'Giắc bơm có điện khi xả không?',h:'Đo nóng, chân khô, tay khô.',a:[['Có','r3'],['Không','r4']]},
r1:{r:'Tắc đường xả',l:1,f:['Lấy dị vật, rửa lọc, nắn ống xả hết gập.']},
r2:{r:'Kẹt hoặc gãy cánh bơm',l:1,f:['Xoay cánh bằng tay. Cánh trượt trên trục thì thay bơm.','Kiểm tra ống xả đặt quá cao.']},
r3:{r:'Cháy bơm xả',l:1,f:['Đo cuộn dây, thường từ hàng chục tới vài trăm Ω. Hở mạch thì thay.']},
r4:{r:'Bo không cấp điện cho bơm',l:1,f:['Đo dây từ bo tới bơm, rồi đo triac xả.','Đo bơm trước khi thay triac, bơm chập sẽ làm cháy triac mới.']}}},
g3:{d:'g',t:'Không vắt, rung mạnh hoặc ồn',n:{
s:{q:'Còn nước trong lồng không?',h:'Còn nước thì máy không cho vắt.',a:[['Còn','r1'],['Đã cạn','c']]},
c:{q:'Chạy vắt không đồ, máy có vắt tốt không?',h:'Kê bốn chân đều, tháo bu lông vận chuyển nếu là máy mới.',a:[['Tốt','r2'],['Rung hoặc ồn','o'],['Không quay','m']]},
o:{q:'Xoay và lắc lồng bằng tay?',h:'Rút điện trước.',a:[['Rơ, rào rạo','r3'],['Trơn, lồng nảy nhiều','r4']]},
m:{q:'Đo motor nguội?',h:'Ba cặp pha bằng nhau. Loại chổi than: chổi còn dài trên khoảng 1 cm.',a:[['Sai','r5'],['Đúng','r6']]},
r1:{r:'Lỗi nằm ở phần xả',l:1,f:['Chuyển sang mục “Không xả nước”.']},
r2:{r:'Đồ dồn cục hoặc kê lệch',l:1,f:['Giảm tải, trộn đồ to với đồ nhỏ, kê lại chân máy.']},
r3:{r:'Hỏng ổ bi, phớt',l:1,f:['Thay cả ổ bi và phớt. Cần cảo và thời gian, chụp ảnh từng bước.','Vỏ lồng dán liền thì so giá với cụm lồng mới.']},
r4:{r:'Giảm chấn hoặc lò xo treo yếu',l:1,f:['Ấn lồng xuống rồi thả, nảy hơn hai lần là giảm chấn hết tác dụng. Thay theo cặp.']},
r5:{r:'Motor hoặc chổi than',l:1,f:['Thay chổi theo cặp. Cuộn dây lệch thì thay stato hoặc motor.']},
r6:{r:'Cảm biến tốc độ hoặc bo motor',l:1,f:['Kiểm tra cảm biến vị trí, giắc bị ẩm.','Chờ tụ xả rồi đo tầng công suất ở thang diode, so ba pha.']}}},
g4:{d:'g',t:'Không lên nguồn hoặc không khởi động',n:{
s:{q:'Bảng điều khiển có sáng không?',h:'Đo ổ cắm trước.',a:[['Không','n'],['Sáng nhưng không chạy','k']]},
n:{q:'Cầu chì và lọc nhiễu còn thông không?',h:'Rút phích, đo từ phích tới bo.',a:[['Đứt','r1'],['Thông','r2']]},
k:{q:'Có nghe tiếng chốt cửa không?',h:'Tắt khóa trẻ em trước.',a:[['Có','r3'],['Không','r4']]},
r1:{r:'Đứt cầu chì hoặc lọc nhiễu',l:1,f:['Tìm tải chập: thanh đun, bơm, van, motor. Sửa xong mới thay.']},
r2:{r:'Nguồn xung trên bo',l:1,f:['Đo tụ chính khoảng 310 V DC, rồi 12 V và 5 V. Bo phủ keo thì cân nhắc thay.']},
r3:{r:'Thiếu điều kiện khác',l:1,f:['Đọc mã lỗi, kiểm tra cấp nước và mực nước.']},
r4:{r:'Khóa cửa',l:1,f:['Đo điện tới khóa khi bấm chạy. Có điện mà không chốt thì thay khóa.','Kiểm tra móc cửa và bản lề xệ.']}}},
g5:{d:'g',t:'Rò nước ra sàn',n:{
s:{q:'Rò vào lúc nào?',h:'Lau khô, đặt giấy ở từng góc.',a:[['Lúc cấp nước','r1'],['Lúc giặt','r2'],['Lúc xả','r3']]},
r1:{r:'Ống cấp hoặc ngăn bột giặt',l:1,f:['Thay gioăng đầu ống, rửa ngăn bột, giảm áp nếu nước quá mạnh.']},
r2:{r:'Gioăng cửa, phớt hoặc quá nhiều bọt',l:1,f:['Lau và soi gioăng cửa. Nước chảy ở giữa lưng máy là phớt trục.','Dùng bột cho máy giặt.']},
r3:{r:'Ống xả hoặc nắp lọc',l:1,f:['Siết nắp lọc, thay gioăng, kiểm tra ống nứt.']}}},
n1:{d:'n',t:'Nước không nóng',n:{
s:{q:'Đèn ELCB và đèn đun có sáng không?',h:'Đèn đun chỉ sáng khi đang đun.',a:[['Không đèn nào','e'],['Có nguồn, không đun','r'],['Đang đun nhưng nước nguội','t']]},
e:{q:'Đầu vào ELCB có 220 V không?',h:'Đo tại cầu đấu, tay khô.',a:[['Có','r1'],['Không','r2']]},
r:{q:'Nút chống quá nhiệt có bị nhảy không?',h:'Cắt điện, mở nắp, ấn nút nhỏ trên cụm rơ le.',a:[['Có','r3'],['Không','r4']]},
t:{q:'Đo thanh đốt (cắt điện, tháo hai dây)?',h:'R = 220² / công suất.',a:[['Hở mạch','r5'],['Đúng','r6']]},
r1:{r:'ELCB nhảy hoặc hỏng',l:1,f:['Chuyển sang mục “ELCB nhảy”. Không đấu tắt.']},
r2:{r:'Mất nguồn',l:1,f:['Kiểm tra aptomat, công tắc hai cực, mối nối bị cháy.']},
r3:{r:'Đã ngắt vì quá nhiệt',l:1,f:['Tìm lý do: rơ le nhiệt dính, thanh đốt đóng cặn dày, đun thiếu nước.','Nhảy lại là thay cụm rơ le.']},
r4:{r:'Rơ le nhiệt hỏng',l:1,f:['Đo thông khi nước nguội. Hở thì thay đúng loại dòng và chiều dài đầu dò.']},
r5:{r:'Đứt thanh đốt',l:1,f:['Thay cùng công suất, cùng mặt bích, kèm gioăng mới.']},
r6:{r:'Đường nước hoặc vòi trộn',l:1,f:['Van một chiều hoặc vòi trộn hỏng làm nước lạnh lọt sang.','Đóng cặn dày cũng làm nóng rất chậm.']}}},
n2:{d:'n',t:'ELCB nhảy',n:{
s:{q:'Cắt aptomat, tháo hai dây thanh đốt và bọc lại. Đóng điện còn nhảy không?',h:'Không ai chạm vào vòi nước trong lúc thử.',a:[['Hết nhảy','r1'],['Vẫn nhảy','d']]},
d:{q:'Tháo tiếp dây sau ELCB, còn nhảy không?',h:'Lúc này ELCB không mang tải nào.',a:[['Hết nhảy','r2'],['Vẫn nhảy','r3']]},
r1:{r:'Thanh đốt rò',l:1,f:['Xác nhận bằng megger 500 V, dưới 2 MΩ là thay.','Kiểm tra luôn thanh magie và gioăng.']},
r2:{r:'Rơ le, đèn hoặc dây ẩm',l:1,f:['Nước rò từ mặt bích hay chảy vào khoang điện. Sửa rò trước, rồi sấy hoặc thay.']},
r3:{r:'ELCB hỏng',l:1,f:['Thay cùng dòng định mức, dòng rò 15 hoặc 30 mA theo thiết kế.','Thử nút TEST sau khi lắp.']}}},
n3:{d:'n',t:'Chạm vòi hoặc bình thấy tê',n:{
s:{q:'Đã cắt điện và ngừng dùng bình chưa?',h:'Bắt buộc trước khi làm tiếp.',a:[['Đã cắt','m']]},
m:{q:'Đo cách điện thanh đốt và điện trở tiếp đất?',h:'Megger 500 V từ cực ra vỏ. Đo thông từ vỏ bình về thanh tiếp địa.',a:[['Thanh đốt dưới 2 MΩ','r1'],['Không có tiếp đất','r2'],['Cả hai tốt','r3']]},
r1:{r:'Thanh đốt rò ra nước',l:1,f:['Thay thanh đốt. ELCB đã không cắt nên phải thay hoặc kiểm tra nó luôn.']},
r2:{r:'Mất tiếp đất',l:1,f:['Kéo dây tiếp đất thật. Không nối vỏ vào ống nước hay dây trung tính.','Kiểm tra ELCB bằng nút TEST và máy đo dòng rò.']},
r3:{r:'Nguồn rò ở thiết bị khác',l:1,f:['Tách từng nhánh trong nhà, đo điện áp giữa ống nước và đất.','Chưa tìm ra thì chưa dùng phòng tắm đó.']}}},
n4:{d:'n',t:'Rò nước hoặc van an toàn chảy',n:{
s:{q:'Nước ra ở đâu?',h:'Cắt điện rồi soi đèn.',a:[['Van an toàn, chỉ khi đun','r1'],['Van an toàn, chảy liên tục','r2'],['Mặt bích đáy','r3'],['Thấm từ vỏ bình','r4']]},
r1:{r:'Giãn nở khi đun',l:1,f:['Nhỏ giọt là van làm đúng việc. Dẫn ống xả ra chỗ thoát, không bịt.']},
r2:{r:'Áp lực nước cao hoặc van bẩn',l:1,f:['Đo áp lực, lắp van giảm áp nếu cao. Gạt cần xả cặn, vẫn chảy thì thay van.']},
r3:{r:'Gioăng mặt bích',l:1,f:['Thay gioăng, siết chéo đều. Kiểm tra khoang điện có bị ướt.']},
r4:{r:'Thủng ruột bình',l:3,f:['Không hàn vá. Thay bình.','Bình mới: thay thanh magie đúng hạn để kéo dài tuổi thọ.']}}}});

// Câu hỏi ôn tập thêm: [bài, câu hỏi, đáp án, đúng, giải thích]
const QX=[
['l1','Tụ chính dàn nóng còn 280 V DC sau khi cắt điện. Làm gì?',['Chập hai chân bằng tua vít','Xả qua bóng sợi đốt rồi đo lại','Chờ 1 phút rồi tháo bo'],1,'Chập trực tiếp gây hồ quang, hỏng bo và nguy hiểm cho mắt.'],
['l1','Khí nào được dùng để thử kín?',['Nitơ khô','Oxy','Khí nén từ máy bơm'],0,'Oxy gặp dầu sẽ nổ. Khí nén mang ẩm vào hệ thống.'],
['l2','Áp hút cao, áp đẩy thấp, dòng thấp. Nghi gì?',['Thiếu gas','Máy nén hở van','Dàn nóng bẩn'],1,'Máy nén không tạo được chênh áp nên hai phía gần nhau.'],
['l2','Quá nhiệt 22 °C và áp hút thấp nghĩa là gì?',['Dàn lạnh đói gas','Dàn lạnh ngập lỏng','Quạt lạnh yếu'],0,'Gas sôi hết quá sớm: thiếu gas hoặc tắc tiết lưu.'],
['l2','Dàn nóng bị bít bụi thì số nào tăng?',['Áp đẩy và dòng','Chỉ áp hút','Không số nào'],0,'Nhiệt không thải được, áp ngưng tăng và máy nén nặng tải.'],
['l3','Chưa có cân và bơm chân không. Có nên nhận ca xì gas?',['Có, nạp theo áp suất','Chưa nên','Có, nếu là inverter'],1,'Thiếu hai món này thì không hút ẩm và không nạp đúng lượng được.'],
['l4','Đo C với S, C với R đều hở, S với R vẫn thông. Máy vừa chạy rất nóng.',['Đứt cuộn dây','Thermic trong đang ngắt, chờ nguội','Chập vòng'],1,'Thermic nối tiếp chân C. Có thể mất tới một giờ mới đóng lại.'],
['l4','Vì sao phải nghỉ ít nhất 5 phút mới đề lại block tủ lạnh?',['Để PTC nguội và áp cân bằng','Để tụ nạp đầy','Để bo khởi động'],0,'PTC còn nóng sẽ không cấp điện cho cuộn đề.'],
['l5','Thanh nhiệt 150 W, 220 V có điện trở khoảng?',['32 Ω','323 Ω','3,2 kΩ'],1,'220² / 150 = 323 Ω.'],
['l5','Cầu chì nhiệt xả đá đứt. Việc nào sai?',['Tìm lý do quá nhiệt','Nối tắt để chạy tạm','Thay đúng nhiệt độ ngắt'],1,'Mất lớp bảo vệ cuối, tủ R600a có nguy cơ cháy.'],
['l6','Thử NTC tốt nhất ở mấy điểm nhiệt độ?',['Một','Hai','Không cần, đo thông là đủ'],1,'0 °C và nhiệt độ phòng. Cảm biến có thể đúng ở điểm này, sai ở điểm kia.'],
['l6','Block inverter bị nghi hỏng. Việc nào không được làm?',['Cấp 220 V trực tiếp','Đo ba cặp cuộn dây','Đo cách điện ra vỏ khi đã rút giắc'],0,'Đây là motor ba pha chạy điện áp điều chế, cấp thẳng sẽ hỏng.'],
['l7','Tụ ghi 35 µF, đo 30 µF. Kết luận?',['Thay','Còn tốt','Không đo được bằng µF'],0,'Lệch −14%, vượt mức 10%.'],
['l7','Có thể thay tụ 35 µF 450 V bằng loại nào?',['35 µF 250 V','35 µF 500 V','50 µF 450 V'],1,'Giữ đúng µF, điện áp bằng hoặc cao hơn.'],
['l8','Lỗi liên lạc hai dàn: đo S với N thấy đứng yên. Bước tiếp?',['Nạp thêm gas','Tách dây xem bo nào giữ mức','Thay máy nén'],1,'Khoanh được bo lỗi hoặc dây lỗi trước khi thay.'],
['l8','Ba pha IPM đo diode được 0,45 / 0,45 / 0,02 V. Nghĩa là?',['Bình thường','Một pha chập','Máy nén kẹt'],1,'Gần 0 V là van công suất pha đó đã chập.'],
['l9','Dàn lạnh đóng băng kín, quá nhiệt gần 0. Làm gì trước?',['Nạp gas','Vệ sinh lưới lọc và lồng sóc','Thay van tiết lưu'],1,'Đủ gas nhưng thiếu gió.'],
['l10','Dấu hiệu rò đáng tin nhất khi nhìn mắt thường?',['Vết dầu loang','Bụi bám đều','Ống đọng sương'],0,'Gas mang theo dầu ra ngoài tại chỗ hở.'],
['l11','Khóa van, áp tăng rồi chững lại. Nghĩa là?',['Còn ẩm','Rò lớn','Đạt'],0,'Nước bay hơi tới áp suất hơi bão hòa rồi dừng. Hút tiếp.'],
['l11','Đồng hồ kim chỉ −0,1 MPa đã đủ kết luận khô chưa?',['Đủ','Chưa, cần đồng hồ micron','Tùy loại gas'],1,'Kim không phân biệt được vài trăm và vài nghìn micron.'],
['l12','Vì sao R410A phải lấy ở pha lỏng?',['Vì là hỗn hợp, lấy hơi sẽ sai tỉ lệ','Để nạp ấm hơn','Để giảm áp bình'],0,'Hai thành phần bay hơi khác nhau.'],
['l13','Tủ R600a: cách nối ống hợp lý?',['Hàn khi còn gas cho nhanh','Nối nguội kiểu LOKRING','Quấn băng tan'],1,'Không có ngọn lửa gần gas cháy.'],
['l13','Hệ thống tủ lạnh nên hở tối đa bao lâu?',['15 phút','2 giờ','1 ngày'],0,'Dầu và phin lọc hút ẩm rất nhanh.'],
['l14','Đầu loe bị xước nhẹ một đường. Nên?',['Siết mạnh hơn','Cắt và loe lại','Bôi keo'],1,'Siết quá lực làm nứt loe, vẫn rò.'],
['l15','Tủ lạnh sau sửa, mục tiêu nhiệt độ ngăn mát?',['2–5 °C','8–10 °C','−2 °C'],0,'Ngăn đông mục tiêu −18 °C.'],
['g1','Báo mất cân bằng khi vắt một chiếc chăn. Làm gì trước?',['Thay giảm chấn','Dàn lại đồ, kiểm tra kê chân','Thay bo'],1,'Đồ dồn một phía là lý do hay gặp nhất.'],
['g2','Ống khí của cảm biến mực nước bị thủng. Máy sẽ?',['Báo thiếu nước, có thể cấp quá đầy','Không khóa cửa','Quay ngược'],0,'Khí thoát ra nên cảm biến không thấy áp suất.'],
['g3','Nước rỉ ở giữa lưng máy, vắt kêu ù. Hỏng gì?',['Van cấp','Phớt và ổ bi','Bơm xả'],1,'Phớt hở để nước vào làm gỉ ổ bi.'],
['n1','Van an toàn nhỏ giọt lúc đun. Nên?',['Bịt lại','Dẫn ống ra chỗ thoát','Thay thanh đốt'],1,'Nước nở ra khi nóng. Bịt van có thể gây nổ bình.'],
['n1','Hở cực N, thanh đốt không nóng. Điểm sau thanh đốt so với đất?',['0 V, an toàn','Vẫn khoảng 220 V','12 V'],1,'Không có dòng nên không có sụt áp trên thanh đốt. Thử ở tab Sơ đồ.'],
['n2','Thanh đốt 2500 W, 220 V có điện trở khoảng?',['19 Ω','190 Ω','1,9 Ω'],0,'48 400 / 2500 = 19,4 Ω.'],
['n3','Thanh magie gần hết. Để nguyên thì sao?',['Ruột bình bị ăn mòn, thủng','Nước nóng nhanh hơn','Không ảnh hưởng'],0,'Hết cực hy sinh thì tới lượt thép ruột bình.']];

/* Mã lỗi: [hãng, cách đọc, mã, nguồn] nguồn: h = tài liệu của hãng, t = bảng tổng hợp */
ERR.f[0][3]='t';ERR.f[1][3]='t';ERR.a.forEach(b=>b[3]='h');
ERR.a[1][2].forEach(e=>{if(e[0]==='E5')e[1]='Máy nén inverter quá nhiệt hoặc quá tải';if(e[0]==='A5')e[1]='Bảo vệ đóng băng khi lạnh, áp cao khi sưởi'});
ERR.f.push(['Panasonic','Mã hiện trên ô thông báo. Máy không có màn hình thì nháy đèn, không có chuẩn chung mọi đời.',[['U10','Cửa mở lâu'],['H01','Cảm biến ngăn đông'],['H02','Cảm biến ngăn mát'],['H05','Cảm biến xả đá'],['H07','Cảm biến nhiệt độ môi trường'],['H10','Cảm biến ngăn rau'],['H12','Cảm biến xả đá ngăn mát'],['H21','Bộ làm đá'],['H27','Quạt ngăn mát'],['H28','Quạt máy nén'],['H29','Quạt ngăn đông kẹt'],['H31','Mạch xả đá ngăn đông'],['H32','Mạch xả đá ngăn mát'],['H34','Van ba ngả'],['H35','Rò gas phía cao áp'],['H36','Rò gas phía thấp áp'],['H40','Bảo vệ máy nén inverter'],['H41','Điện áp thấp'],['H50','Liên lạc giữa các bo'],['H51','Bo điều khiển'],['H52','Điện áp cấp máy nén']],'t'],
['Hitachi','Đếm số nhịp nháy trong một chu kỳ: 4 nhịp là F0 04. Các bảng trên mạng không thống nhất, chỉ dùng để khoanh vùng.',[['F0 02','Tiếp điểm, giắc nối bo'],['F0 03','Khối inverter'],['F0 04','Bám tuyết, hệ xả đá'],['F0 05','Mạch cảm biến dòng khối inverter'],['F0 07','Máy nén quá nóng'],['F0 12','Quạt tủ'],['F0 13','Quạt dàn lạnh'],['F0 14','Điện nguồn không ổn định']],'t']);
ERR.a.push(['Toshiba','Mã hai phần: khối, rồi mã kiểm tra. Đọc bằng remote ở chế độ dịch vụ theo sách máy.',[['00-0C','Cảm biến nhiệt độ phòng TA'],['00-0D','Cảm biến dàn lạnh TC'],['00-11','Quạt dàn lạnh'],['00-12','Bo dàn lạnh'],['01-04','Không có tín hiệu trả về từ dàn nóng'],['01-05','Lệnh không tới dàn nóng'],['02-14','Quá dòng inverter'],['02-16','Mạch dò vị trí, chập cuộn máy nén'],['02-17','Mạch đo dòng'],['02-18','Cảm biến dàn nóng TE, TS'],['02-19','Cảm biến ống đẩy TD'],['02-1A','Quạt dàn nóng'],['02-1C','Ngõ ra máy nén, kẹt hoặc mất pha'],['03-07','Tín hiệu trả về bị ngắt giữa chừng, có thể thiếu gas'],['03-08','Van đảo chiều'],['03-1D','Máy nén không quay'],['03-1E','Ống đẩy quá 117 °C'],['03-1F','Máy nén quá tải hoặc điện áp thấp']],'t'],
['Hitachi','Đếm số lần nháy đèn TIMER.',[['1 lần','Van đảo chiều'],['2 lần','Đang chạy cưỡng bức, không phải lỗi'],['3 lần','Liên lạc hai dàn'],['4 lần','Phần điện dàn nóng'],['5 lần','Rơ le nguồn'],['9 lần','Cảm biến dàn lạnh'],['10 lần','Quạt DC dàn lạnh'],['12 lần','Dây nối hai dàn'],['13 lần','IC nhớ trên bo dàn lạnh']],'h'],
['Sharp','Màn hình hiện lần lượt mã chính và mã phụ. Bảng này chưa đủ mọi mã.',[['1-0','Cảm biến dàn nóng chập'],['1-1','Cảm biến ngoài trời chập'],['1-2','Cảm biến ống hút chập'],['1-3','Cảm biến van hai ngả chập'],['1-4','Cảm biến tản nhiệt chập'],['2-0','Máy nén nóng cao'],['2-1','Ống đẩy quá nhiệt'],['2-2','Dàn nóng quá nhiệt'],['2-3','Dàn lạnh quá nhiệt'],['2-4','IPM nóng cao'],['3-0','Tạm dừng do hút ẩm, không phải hỏng'],['5-0','Cảm biến dàn nóng hở mạch'],['5-1','Cảm biến ngoài trời hở mạch'],['5-2','Cảm biến ống hút hở mạch'],['5-3','Cảm biến van hai ngả hở mạch'],['5-4','Cảm biến ống đẩy hở mạch'],['5-5','Cảm biến tản nhiệt hở mạch'],['6-0','Quá dòng DC'],['6-1','IPM báo lỗi'],['7-0','Quá dòng AC'],['7-1','Có dòng AC khi máy đang tắt'],['13-0','Máy nén không khởi động'],['13-1','Máy nén quay bất thường']],'h'],
['Gree','Mã hiện trên dàn lạnh. Nhiều hãng gia công dùng chung bộ mã này.',[['E1','Áp cao'],['E2','Chống đóng băng'],['E3','Áp thấp, thiếu gas'],['E4','Nhiệt độ ống đẩy cao'],['E5','Quá dòng'],['E6','Liên lạc hai dàn'],['E8','Quá nhiệt'],['F1','Cảm biến phòng'],['F2','Cảm biến dàn lạnh'],['F3','Cảm biến ngoài trời'],['F4','Cảm biến dàn nóng'],['F5','Cảm biến ống đẩy'],['H5','Bảo vệ IPM'],['H6','Quạt dàn lạnh'],['HC','Bảo vệ PFC'],['L3','Quạt dàn nóng'],['LC','Máy nén không khởi động'],['EE','Bộ nhớ EEPROM']],'t'],
['Midea','Bộ mã đời inverter. Đời cũ dùng nghĩa khác.',[['E0','Bộ nhớ EEPROM dàn lạnh'],['E1','Liên lạc hai dàn'],['E2','Tín hiệu điểm không'],['E3','Quạt dàn lạnh'],['E4','Cảm biến dàn lạnh hoặc phòng'],['E5','Cảm biến dàn lạnh hoặc phòng'],['EC','Phát hiện thiếu gas'],['F0','Quá dòng'],['F1','Cảm biến ngoài trời'],['F2','Cảm biến dàn nóng'],['F3','Cảm biến ống đẩy'],['F4','EEPROM dàn nóng'],['F5','Quạt dàn nóng'],['P0','Bảo vệ IPM'],['P1','Điện áp cao hoặc thấp'],['P2','Máy nén quá nhiệt'],['P4','Lỗi lái máy nén']],'t'],
['Casper','Bộ mã treo tường inverter. Máy tủ đứng, âm trần dùng nghĩa khác.',[['E1','Cảm biến phòng'],['E2','Cảm biến dàn nóng'],['E3','Cảm biến dàn lạnh'],['E4','Quạt dàn lạnh'],['E5','Liên lạc hai dàn'],['F0','Quạt dàn nóng'],['F1','IPM'],['F2','PFC'],['F3','Máy nén'],['F7','Điện áp cao hoặc thấp'],['F9','Vi xử lý dàn nóng'],['FA','Cảm biến ống hồi']],'t']);
ERR.g=[['LG','Mã hiện trên màn hình.',[['IE','Không đủ nước vào'],['OE','Không xả được'],['UE','Mất cân bằng khi vắt'],['dE','Cửa chưa khóa'],['LE','Motor kẹt hoặc quá tải'],['AE','Bộ ly hợp, máy cửa trên'],['CE','Quá dòng motor'],['FE','Nước quá đầy'],['PE','Cảm biến mực nước'],['tE','Cảm biến nhiệt độ'],['SUD','Quá nhiều bọt'],['CL','Khóa trẻ em, không phải lỗi'],['tCL','Nhắc vệ sinh lồng, không phải lỗi']],'h'],
['Samsung','Đời cũ dùng chữ E, đời mới dùng chữ C.',[['4C','Không vào nước, đời cũ 4E'],['5C','Không xả được, đời cũ 5E'],['Ub','Mất cân bằng, có máy hiện UE'],['dC','Cửa chưa đóng, đời cũ dE'],['LC','Rò nước hoặc mực nước, đời cũ LE'],['OC','Tràn nước'],['1C','Cảm biến mực nước'],['3C','Motor'],['HC','Nhiệt độ nước đun cao'],['8C','Cảm biến rung']],'h'],
['Electrolux','Máy không có màn hình: số lần nháy là số đầu, nháy 2 lần là nhóm E20.',[['E10','Cấp nước'],['E11','Cấp nước không đủ'],['E20','Xả nước'],['E21','Xả không hết'],['E31','Cảm biến mực nước'],['E40','Khóa cửa'],['E41','Cửa chưa đóng'],['E50','Nhóm lỗi motor'],['E52','Mất tín hiệu đo tốc độ motor'],['E61','Đun không đủ nóng'],['E66','Rơ le thanh đun'],['EF0','Bọt hoặc nước tràn'],['EH0','Điện áp nguồn bất thường']],'t']];
ERR.n=[];
