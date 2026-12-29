// Expressions en vietnamien : es ^ sens littéral ^ sens ^ équivalent ^ exemple ^ note culturelle.
(function () {
  const E = window.VI_EXP = {}, V = window.VI_VER = {};
  const lire = (o, s) => s.trim().split('\n').forEach((l) => { const c = l.split(' ^ '); o[c[0].trim()] = c.slice(1); });
  lire(E, `
Ser pan comido ^ Là bánh mì đã ăn rồi ^ Rất dễ ^ Dễ như ăn bánh ^ Bài thi dễ như ăn bánh. ^ Bánh mì là trung tâm của bàn ăn Tây Ban Nha, bữa nào cũng có. Thứ “đã ăn rồi” thì chẳng còn tốn công sức nào.
Ponerse como un tomate ^ Trở nên như quả cà chua ^ Đỏ mặt vì ngượng hoặc nhút nhát ^ Mặt đỏ như gấc ^ Khi tôi bắt chuyện, mặt cậu ấy đỏ như gấc. ^ Cà chua từ châu Mỹ sang vào thế kỷ 16 và trở thành trụ cột của ẩm thực Tây Ban Nha: gazpacho, pan con tomate… và cả lễ hội Tomatina ở Buñol.
Ser mi media naranja ^ Là nửa quả cam của tôi ^ Người bạn đời lý tưởng ^ Một nửa của tôi ^ Sau hai mươi năm, cô ấy vẫn là một nửa của tôi. ^ Hình ảnh này gợi lại huyền thoại của Platon: con người bị chẻ đôi và đi tìm nửa kia của mình. Tây Ban Nha, xứ sở của cam, đã chọn loại quả này.
Dar calabazas ^ Tặng quả bí ngô ^ Từ chối lời tỏ tình; cũng có nghĩa: đánh trượt trong kỳ thi ^ Cho ai đó ăn “bơ” ^ Cậu ấy rủ cô ấy đi chơi và bị từ chối. ^ Tương truyền thời cổ đại và Trung cổ, người ta tin rằng bí ngô làm nguội ham muốn. Cô gái tặng bí ngô cho người theo đuổi nghĩa là nói “không”.
Importar un pimiento ^ Quan trọng bằng một quả ớt chuông ^ Chẳng quan trọng chút nào ^ Chẳng đáng bận tâm ^ Họ nói gì tôi cũng mặc kệ. ^ Ớt chuông rẻ và nhiều nên tượng trưng cho thứ không có giá trị. Cách nói khác: “un pepino” (dưa chuột), “un rábano” (củ cải).
Ser más bueno que el pan ^ Tốt hơn cả bánh mì ^ Vô cùng tốt bụng ^ Hiền như bụt ^ Ông của bạn hiền như bụt. ^ Bánh mì tượng trưng cho những gì giản dị, bổ dưỡng và thiết yếu.
Ponerse las botas ^ Xỏ ủng vào ^ Ăn rất nhiều; cũng có nghĩa: tận hưởng hết mức ^ Ăn một bữa no nê ^ Ở đám cưới chúng tôi đã ăn một bữa no nê. ^ Ngày xưa chỉ người giàu mới đi ủng: “xỏ ủng” là sống như người giàu, nên được ăn thỏa thích.
Dar gato por liebre ^ Đưa mèo thay cho thỏ rừng ^ Lừa ai đó, bán cho họ thứ kém hơn ^ Treo đầu dê bán thịt chó ^ Cẩn thận ở chợ đó, họ hay treo đầu dê bán thịt chó. ^ Vào Thế kỷ Vàng, chủ quán trọ bị nghi là dọn thịt mèo thay thịt thỏ. Tiểu thuyết thời đó hay chế giễu chuyện này.
Estar como una sopa ^ Như một bát súp ^ Ướt sũng ^ Ướt như chuột lột ^ Tôi về đến nhà ướt như chuột lột. ^ Ngày trước “sopa” chỉ miếng bánh mì nhúng đẫm nước dùng, từ đó mà có hình ảnh này.
Llevarse como el perro y el gato ^ Cư xử với nhau như chó và mèo ^ Cãi nhau suốt ^ Như chó với mèo ^ Các anh em tôi cứ như chó với mèo. ^ Nhiều ngôn ngữ có cùng cách nói này, kể cả tiếng Việt.
Ser un gallina ^ Là một con gà mái ^ Hèn nhát ^ Nhát như thỏ đế ^ Đừng nhát thế, nhảy xuống nước đi. ^ Chú ý: với đàn ông người ta nói “un gallina”. Ngược lại là “ser un gallito”: chú gà trống nhỏ thích ra oai.
Ser la oveja negra ^ Là con cừu đen ^ Người khác biệt, lạc loài trong nhóm ^ Con cừu đen của gia đình ^ Tôi luôn là con cừu đen của gia đình. ^ Len đen không nhuộm được nên người chăn cừu ít chuộng. Tây Ban Nha từng sống nhờ len cừu Merino suốt một thời gian dài.
Estar como una cabra ^ Như một con dê ^ Hơi điên điên ^ Dở hơi, tưng tửng ^ Chú của bạn hơi tưng tửng nhưng rất vui. ^ Dê nhảy từ tảng đá này sang tảng đá khác không báo trước: chúng tượng trưng cho cách cư xử khó đoán.
Por si las moscas ^ Phòng khi có ruồi ^ Để phòng xa ^ Phòng khi bất trắc ^ Mang ô theo đi, phòng khi cần. ^ Ngày xưa người ta đậy thức ăn để tránh ruồi, dù chưa thấy con nào.
A otra cosa, mariposa ^ Sang chuyện khác nào, bướm ơi ^ Chuyển sang chuyện khác ^ Thôi, sang chuyện khác ^ Rồi, thế là xong. Sang chuyện khác nào! ^ Chữ “mariposa” chỉ có mặt để gieo vần, như con bướm bay từ hoa này sang hoa khác.
Ser perro viejo ^ Là con chó già ^ Giàu kinh nghiệm và khôn ngoan ^ Cáo già ^ Đừng tìm cách lừa ông ấy: cáo già đấy. ^ Con chó già biết mọi mánh khóe và không dễ mắc bẫy.
En boca cerrada no entran moscas ^ Miệng ngậm thì ruồi không bay vào ^ Tốt hơn là im lặng ^ Im lặng là vàng ^ Đừng nói gì trong cuộc họp: im lặng là vàng. ^ Một câu tục ngữ rất cổ của nông thôn Tây Ban Nha, đề cao sự thận trọng.
Cría cuervos y te sacarán los ojos ^ Nuôi quạ rồi chúng sẽ mổ mắt bạn ^ Người bạn giúp có thể quay lại hại bạn ^ Nuôi ong tay áo ^ Tôi dạy nó mọi thứ và giờ nó giành khách của tôi. Đúng là nuôi ong tay áo… ^ Người ta thường chỉ nói phần đầu: “Cría cuervos…”. Ai cũng biết phần sau.
Echar una mano ^ Quăng một bàn tay ^ Giúp đỡ ^ Giúp một tay ^ Bạn giúp mình một tay chuyển nhà nhé? ^ Rất thông dụng: ở Tây Ban Nha người ta hay nhờ vả bằng câu nhẹ nhàng này.
Costar un ojo de la cara ^ Đáng giá một con mắt trên mặt ^ Rất đắt ^ Đắt cắt cổ ^ Căn hộ này đắt cắt cổ. ^ Đôi khi câu này được gắn với Diego de Almagro, người mất một mắt trong trận chiến và được cho là đã nói cuộc chinh phục khiến ông mất “một con mắt trên mặt”. Một giai thoại chưa được chứng minh.
Tomar el pelo ^ Nắm tóc ^ Trêu đùa, chọc ghẹo ai ^ Đùa ai đó ^ Bạn đang đùa tôi đấy à? ^ Một trong những thành ngữ thông dụng nhất: nếu ai đó cười trước phản ứng của bạn thì họ đang “tomando el pelo”.
Meter la pata ^ Thò chân vào ^ Làm điều hớ hênh ^ Lỡ lời, hớ ^ Tôi lỡ lời: tôi đã kể với cô ấy về bữa tiệc bất ngờ. ^ Hình ảnh con vật thò chân vào bẫy.
Ser uña y carne ^ Là móng và thịt ^ Không thể tách rời ^ Như hình với bóng ^ Lucía và Marta như hình với bóng từ thời đi học. ^ Tách móng khỏi thịt thì đau: đó là tình bạn thân thiết nhất.
Hablar por los codos ^ Nói bằng khuỷu tay ^ Nói không ngừng ^ Nói như khướu ^ Bà hàng xóm của tôi nói như khướu. ^ Có người huých khuỷu tay để giữ sự chú ý của bạn: họ nói cả bằng khuỷu tay!
Estar hasta las narices ^ Đầy đến tận mũi ^ Chán ngấy ^ Chán đến tận cổ ^ Tôi chán đến tận cổ tiếng ồn này rồi. ^ Hãy hình dung một cái bình đầy tới miệng: thêm chút nữa là chết đuối.
No tener pelos en la lengua ^ Không có lông trên lưỡi ^ Nghĩ gì nói nấy ^ Nói thẳng như ruột ngựa ^ Bà giám đốc mới nói thẳng như ruột ngựa. ^ Ở Tây Ban Nha, sự thẳng thắn khá được ưa chuộng, hơn nhiều nước nói tiếng Tây Ban Nha khác, nơi người ta thích nói nhẹ đi.
Ojos que no ven, corazón que no siente ^ Mắt không thấy, tim không đau ^ Điều không biết thì không làm ta buồn ^ Mắt không thấy, tim không đau ^ Đừng nói với cô ấy là bạn làm vỡ cốc: mắt không thấy… ^ Một câu tục ngữ rất cổ, đã được nhắc đến từ Thế kỷ Vàng.
Estar en Babia ^ Ở Babia ^ Lơ đãng, mơ màng ^ Hồn để trên mây ^ Xin lỗi, bạn nói gì nhỉ? Hồn tôi để trên mây. ^ Babia là một vùng núi có thật ở tỉnh León. Các vua León đến đó nghỉ ngơi, xa việc triều chính: khi vua “ở Babia” thì chẳng để ý đến gì cả.
A buenas horas, mangas verdes ^ Đúng giờ gớm, tay áo xanh ^ Đến quá muộn, chẳng còn ích gì ^ Nước đến chân mới nhảy thì đã muộn ^ Giờ bạn mới đem ô cho tôi à? Muộn quá rồi! ^ Santa Hermandad, đội dân binh lập vào thế kỷ 15, mặc tay áo màu xanh lá. Họ nổi tiếng là đến nơi khi bọn cướp đã đi mất.
Armarse la de San Quintín ^ Nổ ra trận San Quintín ^ Cãi vã to, hỗn loạn ^ Ầm ĩ cả lên ^ Khi cô ấy biết chuyện, mọi thứ ầm ĩ cả lên. ^ Nhắc đến trận San Quintín (1557), chiến thắng lớn của Tây Ban Nha trước Pháp dưới thời Felipe II, người đã xây El Escorial để kỷ niệm.
Hacerse el sueco ^ Giả làm người Thụy Điển ^ Giả vờ không hiểu ^ Giả ngây giả ngô ^ Tôi đòi tiền mà anh ta giả ngây. ^ Chẳng liên quan gì đến Thụy Điển! Người ta thường cho là từ tiếng Latinh “soccus”, giày của diễn viên hài, sau thành “zueco” (guốc gỗ): người đi guốc bị coi là quê mùa, chẳng hiểu gì.
Estar sin blanca ^ Không có đồng “blanca” nào ^ Không còn tiền ^ Cháy túi ^ Cuối tuần này tôi không đi chơi được, cháy túi rồi. ^ “Blanca” là đồng xu giá trị rất thấp ở Castilla cuối thời Trung cổ. Không có nổi một đồng nghĩa là trắng tay.
Quien fue a Sevilla perdió su silla ^ Ai đi Sevilla thì mất ghế ^ Rời chỗ là mất chỗ ^ Đi mất chỗ ^ Bạn đứng dậy nên giờ tôi ngồi: đi là mất chỗ… ^ Người ta giải thích bằng một vụ tranh chấp thế kỷ 15: vị tổng giám mục đi Sevilla, khi về không lấy lại được ghế của mình ở Santiago de Compostela.
Tener más cuento que Calleja ^ Có nhiều chuyện hơn Calleja ^ Phóng đại, bịa chuyện ^ Nói như rồng leo ^ Đừng tin anh ta, toàn bịa chuyện thôi. ^ Saturnino Calleja, nhà xuất bản ở Madrid cuối thế kỷ 19, đã in hàng nghìn truyện thiếu nhi giá rẻ. Tên ông trở thành biểu tượng của chuyện kể.
Ser más papista que el Papa ^ Theo Giáo hoàng hơn cả Giáo hoàng ^ Khắt khe hơn cả người đặt ra luật ^ Bảo hoàng hơn vua ^ Sếp cho phép đi muộn, nhưng cô ấy lại bảo hoàng hơn vua. ^ Công giáo in dấu sâu đậm trong tiếng Tây Ban Nha, với hàng chục thành ngữ tôn giáo.
Donde Cristo perdió el gorro ^ Nơi Chúa đánh rơi mũ ^ Rất xa ^ Nơi khỉ ho cò gáy ^ Nhà anh ấy ở nơi khỉ ho cò gáy. ^ Cách nói vui, thân mật, không rõ nguồn gốc. Cách khác: “en el quinto pino” (ở cây thông thứ năm), theo hàng thông trên một đại lộ ở Madrid.
Hacer su agosto ^ Làm tháng Tám của mình ^ Kiếm được nhiều tiền nhờ dịp tốt ^ Trúng mánh ^ Trời nóng, người bán kem trúng lớn. ^ Tháng Tám là mùa gặt, lúc nông dân kiếm tiền cho cả năm.
Ser del año de la pera ^ Từ năm quả lê ^ Rất cũ, lỗi thời ^ Cũ rích, từ thời Bảo Đại ^ Chiếc điện thoại này cũ từ thời Bảo Đại. ^ Một mốc thời gian xa xưa tưởng tượng, giống như “del año la nana”.
Estar en las nubes ^ Ở trên mây ^ Đãng trí ^ Đầu óc trên mây ^ Hôm nay đầu óc bạn trên mây, có chuyện gì thế? ^ Giới trẻ dùng câu này nhiều hơn “estar en Babia”.
Quedarse en blanco ^ Còn lại màu trắng ^ Đầu óc trống rỗng ^ Quên sạch ^ Trong bài thi nói, tôi quên sạch. ^ Màu trắng gợi đến trang giấy trống.
Llover a cántaros ^ Mưa từng vò ^ Mưa rất to ^ Mưa như trút nước ^ Mang ô đi, trời mưa như trút nước. ^ “Cántaro” là vò đất nung lớn ngày xưa dùng để gánh nước.
Más vale tarde que nunca ^ Muộn còn hơn không bao giờ ^ Muộn còn hơn không ^ Muộn còn hơn không ^ Bà ấy bắt đầu học tiếng Anh ở tuổi 60: muộn còn hơn không. ^ Nhiều ngôn ngữ có cùng câu tục ngữ này: rất dễ nhớ!
Ser un rollo ^ Là một cuộn ^ Chán ^ Chán ngắt ^ Bộ phim chán ngắt. ^ Ở Tây Ban Nha “rollo” dùng được cho mọi thứ: “¿De qué va el rollo?” (chuyện gì vậy?), “buen rollo” (không khí vui vẻ).
Ir de tapas ^ Đi tapas ^ Đi từ quán này sang quán khác ăn những món nhỏ ^ Đi ăn vặt, lai rai ^ Tối nay mình đi ăn tapas ở trung tâm nhé? ^ Tương truyền “tapa” là lát bánh mì hoặc giăm bông đặt lên ly để “tapar” (đậy) cho khỏi ruồi. Ở Granada hay León, gọi đồ uống thường được tặng kèm.
Hacer puente ^ Bắc cầu ^ Nghỉ thêm ngày giữa ngày lễ và cuối tuần ^ Nghỉ bắc cầu ^ Thứ Năm là ngày lễ nên chúng tôi nghỉ bắc cầu. ^ “Cây cầu tháng Mười Hai” (ngày 6 và 8) là nổi tiếng nhất: cả nước Tây Ban Nha đi nghỉ.
Ponerse las pilas ^ Lắp pin vào ^ Bắt tay vào làm nghiêm túc ^ Xốc lại tinh thần ^ Muốn đỗ thì xốc lại tinh thần đi. ^ Thành ngữ hiện đại: như món đồ hết pin, người đó không hoạt động nữa.
Tirar la casa por la ventana ^ Ném nhà qua cửa sổ ^ Chi tiêu không tiếc tay ^ Chơi lớn ^ Họ chơi lớn cho đám cưới. ^ Chuyện kể phổ biến nhất: người trúng xổ số ném đồ cũ qua cửa sổ để mua đồ mới. Xổ số Giáng sinh ngày 22 tháng 12 đến nay vẫn là sự kiện của cả nước.
Consultarlo con la almohada ^ Hỏi ý cái gối ^ Để qua đêm suy nghĩ rồi mới quyết định ^ Để mai hẵng tính ^ Tôi chưa trả lời ngay đâu, để tôi ngủ một giấc rồi tính. ^ Nhiều ngôn ngữ có cùng ý: ngủ một đêm rồi quyết định sẽ sáng suốt hơn.
Al que madruga, Dios lo ayuda ^ Ai dậy sớm thì Chúa giúp ^ Người dậy sớm thì được việc ^ Trâu chậm uống nước đục ^ Tôi dậy lúc sáu giờ: ai dậy sớm thì được việc. ^ Người Tây Ban Nha thích đáp lại: “No por mucho madrugar amanece más temprano” (dậy sớm mấy trời cũng không sáng nhanh hơn).
Quedarse de piedra ^ Hóa thành đá ^ Sững sờ ^ Chết lặng ^ Khi thấy giá, tôi chết lặng. ^ Như một bức tượng: sự ngạc nhiên làm ta đứng hình.
Dar en el clavo ^ Đánh trúng đinh ^ Nói hoặc làm chính xác ^ Trúng phóc ^ Bạn nói trúng phóc: đó chính là vấn đề. ^ Hình ảnh nhát búa đánh đúng chỗ.
Irse por las ramas ^ Đi theo các cành cây ^ Nói lan man ^ Vòng vo tam quốc ^ Đừng vòng vo nữa, kể xem chuyện gì đã xảy ra. ^ Người ta trèo cây theo thân, nhưng lại lạc giữa các cành.
Poner los puntos sobre las íes ^ Đặt dấu chấm lên chữ i ^ Nói cho thật rõ ràng ^ Nói cho ra ngô ra khoai ^ Trong cuộc họp tôi đã nói cho ra ngô ra khoai. ^ Dấu chấm trên chữ “i” xuất hiện thời Trung cổ để phân biệt chữ này trong bản chép tay.
Tener enchufe ^ Có ổ cắm điện ^ Có quan hệ, có người đỡ đầu ^ Con ông cháu cha ^ Anh ấy có việc nhờ quen biết. ^ “Enchufado” là người được “cắm” vào đúng mạng lưới. Từ này mang nghĩa rất xấu ở Tây Ban Nha.
No hay mal que por bien no venga ^ Không có điều dở nào mà không đem đến điều hay ^ Trong cái rủi có cái may ^ Trong cái rủi có cái may ^ Tôi lỡ tàu và gặp vợ tôi ở nhà ga: trong cái rủi có cái may. ^ Câu tục ngữ thể hiện sự lạc quan của dân gian lúc khó khăn.
Dime con quién andas y te diré quién eres ^ Nói cho tôi biết bạn đi với ai, tôi sẽ nói bạn là ai ^ Nhìn bạn bè biết con người ^ Gần mực thì đen, gần đèn thì rạng ^ Cẩn thận với những người bạn đó: gần mực thì đen… ^ Cervantes để Sancho Panza nói câu này trong Don Quijote.
Estar en la luna de Valencia ^ Ở trên mặt trăng Valencia ^ Lơ đãng hoàn toàn ^ Hồn bay đi đâu mất ^ Tôi đang nói mà hồn bạn bay đi đâu. ^ Chuyện kể rằng ban đêm Valencia đóng cổng thành: ai về muộn phải ở ngoài “dưới trăng Valencia”.
¡Pura vida! ^ Cuộc sống thuần khiết! ^ Mọi thứ đều ổn; xin chào; cảm ơn: câu dùng cho mọi tình huống ^ Tuyệt lắm! ^ Bạn khỏe không? — Tuyệt lắm! ^ Khẩu hiệu không chính thức của Costa Rica, tóm gọn lối sống thư thả, gần thiên nhiên. Người Costa Rica được gọi là “ticos”.
¡Qué padre! ^ Bố quá! ^ Tuyệt quá! ^ Đỉnh quá! ^ Bạn đi Cancún à? Tuyệt quá! ^ Ở Mexico “padre” nghĩa là tuyệt, còn “madre” thường thô tục. “Me vale madre” nghĩa là “tôi mặc kệ” (suồng sã).
Ahorita ^ Bây giờ nho nhỏ ^ Ngay bây giờ… hoặc lát nữa, tùy giọng nói! ^ Tí nữa ^ Tí nữa con làm, mẹ ạ. ^ Đuôi giảm nhẹ làm thời gian co giãn: “ahorita” có thể là một phút hoặc ba tiếng nữa. Muốn nói “ngay lập tức” thì dùng “ahoritita”!
¡Qué chévere! ^ Thật chévere! ^ Tuyệt! ^ Hay quá! ^ Bữa tiệc tuyệt lắm. ^ Rất phổ biến ở Venezuela, Colombia, Peru và vùng Caribe. Từ này có thể đến từ Tây Phi, theo những người bị bắt làm nô lệ.
Ser buena onda ^ Là làn sóng tốt ^ Dễ thương, dễ gần ^ Dễ mến ^ Anh họ bạn dễ mến thật. ^ “Onda” dùng ở Mexico và Argentina: “¿Qué onda?” (sao rồi?). Ở Argentina, “re” để nhấn mạnh: “re lindo”, “re bien”.
¡No manches! ^ Đừng làm bẩn! ^ Không thể nào! ^ Đùa à! ^ Bạn trúng số à? Không thể nào! ^ Cách nói lịch sự của một câu cảm thán thô hơn. Rất phổ biến trong giới trẻ Mexico.
¡Al tiro! ^ Ngay phát bắn! ^ Ngay lập tức ^ Ngay và luôn ^ Tôi gọi cho bạn ngay. ^ Tiếng Tây Ban Nha ở Chile nổi tiếng nói nhanh và nhiều từ riêng: “cachai” (hiểu không?), “pololo” (bạn trai), “fome” (chán).
Estar crudo ^ Còn sống (chưa chín) ^ Mệt vì say rượu hôm trước ^ Vật vờ sau cơn say ^ Đừng hét, tôi còn đang mệt vì rượu. ^ Bài thuốc của người Mexico: “chilaquiles” hoặc nước dùng cay. Ở Tây Ban Nha nói “tener resaca”; ở Colombia, “tener guayabo”.
No dar papaya ^ Đừng đưa đu đủ ^ Đừng để người khác có cơ hội lợi dụng mình ^ Đừng hớ hênh ^ Cất điện thoại vào túi, đừng hớ hênh. ^ Quy tắc vàng của đời sống thành thị Colombia: đu đủ, loại quả dễ hái, là cơ hội dâng tận tay. Cũng dùng khi khuyên đừng để bị chê cười.
Hacer una vaca ^ Làm một con bò ^ Góp tiền chung ^ Hùn tiền ^ Mình hùn tiền mua quà cho Sofi đi. ^ Ở Argentina, Chile hay Colombia nghĩa là góp tiền. Cẩn thận: ở Peru, “hacer la vaca” là trốn học!
Ser un chanta ^ Là một “chanta” ^ Kẻ lừa bịp, không đáng tin ^ Kẻ ba hoa ^ Đừng cho anh ta vay tiền, đồ lừa bịp đấy. ^ Từ thuộc “lunfardo”, tiếng lóng Buenos Aires ra đời ở khu cảng thế kỷ 19, có nhiều từ gốc Ý (“laburo” = việc làm, “mina” = cô gái).
`);
  // Verbes : es ^ sens ^ exemple ^ note
  lire(V, `
irse ^ Rời đi (≠ ir: đi đến) ^ Tôi đi đây, mai gặp nhé! ^ “Voy al cine” = tôi đi xem phim; “me voy” = tôi về đây.
quedarse ^ Ở lại (≠ quedar: hẹn gặp, còn lại) ^ Hôm nay tôi ở nhà. ^ “¿Queda pan?” = còn bánh mì không?; “me quedo” = tôi ở lại.
dormirse ^ Ngủ thiếp đi (≠ dormir: ngủ) ^ Tôi ngủ thiếp đi khi xem phim. ^ Còn có: “se me durmió la pierna” (chân tôi bị tê).
llevarse bien / mal con ^ Hợp / không hợp với ai ^ Tôi rất hợp với mẹ chồng. ^ Không có “se”, “llevar” = mang, đưa đi.
acordarse de ^ Nhớ ra, nhớ đến ^ Bạn còn nhớ tôi không? ^ Đừng quên “de”: “me acuerdo de ti”.
darse cuenta de ^ Nhận ra ^ Tôi không để ý giờ. ^ Dễ nhầm: “realizar” = thực hiện, không phải “nhận ra”.
fijarse en ^ Để ý, chú ý đến ^ Bạn có để ý chiếc váy của cô ấy không? ^ “¡Fíjate!” = xem này! thử nghĩ xem!
enterarse de ^ Biết tin, hay tin ^ Tôi biết tin qua đài. ^ “No me entero” (thân mật) = tôi chẳng hiểu gì.
ponerse + adjectif ^ Trở nên (thay đổi tạm thời) ^ Cô ấy trở nên lo lắng trước kỳ thi. ^ Thay đổi lâu dài: “volverse” (se volvió loco), “hacerse” (se hizo rico).
quejarse de ^ Phàn nàn về ^ Anh ấy lúc nào cũng phàn nàn về thời tiết. ^ Danh từ: “la queja” (lời phàn nàn).
despedirse de ^ Chào tạm biệt ^ Cô ấy đi mà không chào ai. ^ Không có “se”, “despedir” = sa thải.
parecerse a ^ Trông giống ^ Bạn giống bố lắm. ^ “Parecer” không có “se” = có vẻ: “parece fácil”.
atreverse a ^ Dám ^ Tôi không dám nói với anh ấy. ^ Luôn đi với “a” + động từ nguyên mẫu.
arrepentirse de ^ Hối hận ^ Tôi không hối hận điều gì. ^ Mạnh hơn “sentir” (“lo siento” = tôi xin lỗi).
pasarse ^ Quá tay, quá đáng ^ Bạn cho quá tay muối rồi. ^ “¡Te pasaste!” = bạn quá đáng rồi!; “pasarse por” = ghé qua.
apuntarse a ^ Đăng ký, tham gia ^ Đi xem phim không? — Tôi đi! ^ Rất phổ biến khi nói: “¿Te apuntas?” = bạn tham gia không?
quedar con ^ Hẹn gặp với ^ Tôi hẹn gặp Ana lúc tám giờ. ^ “Quedar en” = thống nhất: “quedamos en vernos el lunes”.
pensar en ^ Nghĩ đến ^ Tôi nghĩ đến bạn nhiều lắm. ^ “Pensar de” = có ý kiến về: “¿qué piensas de él?”.
soñar con ^ Mơ thấy, mơ về ^ Tôi mơ được đi Patagonia. ^ Bẫy: dùng “con”, không dùng “de”.
echar de menos ^ Nhớ (ai) ^ Tôi nhớ gia đình. ^ Ở Mỹ Latinh người ta hay dùng “extrañar”: “te extraño”.
tener ganas de ^ Muốn, thèm ^ Tôi muốn gặp bạn lắm. ^ “¡Qué ganas!” = nóng lòng quá!
caer bien / mal ^ Thấy có cảm tình / không ưa (ai) ^ Tôi rất có cảm tình với bạn trai của bạn. ^ Dùng như “gustar”: “me cae bien” = tôi quý anh ấy.
contar con ^ Trông cậy vào ^ Bạn có thể tin cậy ở tôi. ^ Bẫy: dùng “con”, không dùng “sobre”.
depender de ^ Phụ thuộc vào ^ Còn tùy thời tiết. ^ “Depende” đứng một mình = còn tùy.
tardar en ^ Mất (thời gian) để ^ Bạn mất bao lâu để đến nơi? ^ “No tardes” = đừng lâu quá nhé.
tratar de ^ Cố gắng; nói về ^ Hãy cố đến đúng giờ. / Bộ phim nói về gì? ^ “Se trata de” = đó là chuyện về.
dar igual ^ Sao cũng được ^ Xem phim hay xem kịch với tôi cũng được. ^ Cách nói thân mật tương tự: “me da lo mismo”.
hacer falta ^ Cần ^ Tôi cần nghỉ một chút. ^ “No hace falta” = không cần đâu.
dar con ^ Tìm ra ^ Cuối cùng tôi đã tìm ra giải pháp. ^ Còn có: “dar con alguien” = tình cờ gặp ai.
acabar con ^ Chấm dứt ^ Phải chấm dứt nạn tham nhũng. ^ “Acabar de” = vừa mới (xem cụm hai động từ).
salir con ^ Hẹn hò với ^ Cô ấy đang hẹn hò với một anh chàng ở Bilbao. ^ “Salir de” = ra khỏi một nơi.
confiar en ^ Tin tưởng ^ Tôi hoàn toàn tin bạn. ^ Bẫy: dùng “en”, không dùng “a”.
acabar de + infinitif ^ Vừa mới ^ Tôi vừa đến. ^ Rất gần với “vừa” trong tiếng Việt: “acabo de comer” = tôi vừa ăn.
volver a + infinitif ^ Làm lại ^ Mai gọi lại cho tôi nhé. ^ Tương đương chữ “lại” đứng sau động từ.
dejar de + infinitif ^ Ngừng, bỏ ^ Tôi đã bỏ thuốc lá. ^ “No dejes de visitar el museo” = nhớ ghé thăm bảo tàng.
ponerse a + infinitif ^ Bắt đầu làm gì ^ Trời bắt đầu mưa. ^ Đột ngột hơn “empezar a”.
echarse a + infinitif ^ Bật (cười, khóc) ^ Cô ấy bật cười. ^ Chủ yếu dùng với reír, llorar, correr, temblar.
llevar + durée + gérondif ^ Đã làm gì được bao lâu ^ Tôi học tiếng Tây Ban Nha được ba năm rồi. ^ Tự nhiên hơn “hace tres años que estudio”.
seguir + gérondif ^ Vẫn đang ^ Trời vẫn đang mưa. ^ Phủ định: “seguir sin” + nguyên mẫu (sigo sin entender).
estar a punto de + infinitif ^ Sắp ^ Tàu sắp chạy. ^ “Estuve a punto de caerme” = tôi suýt ngã.
sacar adelante ^ Lo cho đến nơi đến chốn ^ Bà ấy một mình nuôi ba con khôn lớn. ^ “Salir adelante” = vượt qua khó khăn.
llevar a cabo ^ Thực hiện ^ Họ đã thực hiện một cuộc điều tra. ^ Hơi trang trọng, rất phổ biến trên báo chí.
venirse abajo ^ Sụp đổ, suy sụp ^ Nghe tin, cô ấy suy sụp. ^ “Echar abajo” = phá đổ.
echar a perder ^ Làm hỏng ^ Cơn mưa làm hỏng bữa tiệc. ^ Với thức ăn: “se echó a perder” = bị hỏng, thiu.
dar marcha atrás ^ Rút lại, lùi bước ^ Chính phủ đã rút lại quyết định. ^ Nghĩa đen: lùi xe.
salirse con la suya ^ Đạt được ý mình ^ Lúc nào anh ta cũng đạt được ý mình. ^ “La suya” = ý muốn của mình.
dar largas ^ Khất lần, trì hoãn ^ Tôi đòi tiền mà anh ta cứ khất lần. ^ Rất phổ biến trong công việc.
hacer la vista gorda ^ Nhắm mắt làm ngơ ^ Thầy giáo nhắm mắt làm ngơ. ^ Nghĩa đen: “làm cho cái nhìn béo ra”.
echar en cara ^ Trách móc ^ Cô ấy luôn trách móc lỗi của tôi. ^ Trách “algo a alguien”: “me echó en cara que llegara tarde”.
`);
})();
