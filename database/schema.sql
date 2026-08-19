CREATE EXTENSION IF NOT EXISTS pgcrypto;
CREATE TYPE user_role AS ENUM ('citizen','employee','admin');
CREATE TYPE application_status AS ENUM ('draft','submitted','processing','needs_edit','completed','rejected');
CREATE TABLE users(id BIGSERIAL PRIMARY KEY,full_name VARCHAR(150) NOT NULL,national_id VARCHAR(11) UNIQUE,email VARCHAR(255) UNIQUE NOT NULL,password_hash TEXT NOT NULL,phone VARCHAR(20),role user_role NOT NULL DEFAULT 'citizen',is_active BOOLEAN NOT NULL DEFAULT true,created_at TIMESTAMPTZ NOT NULL DEFAULT now(),updated_at TIMESTAMPTZ NOT NULL DEFAULT now());
CREATE TABLE services(id BIGSERIAL PRIMARY KEY,slug VARCHAR(80) UNIQUE NOT NULL,title VARCHAR(150) NOT NULL,description TEXT NOT NULL,category VARCHAR(80),duration_label VARCHAR(80),fee_amount NUMERIC(12,2) NOT NULL DEFAULT 0,required_documents JSONB NOT NULL DEFAULT '[]',form_schema JSONB NOT NULL DEFAULT '{}',is_active BOOLEAN NOT NULL DEFAULT true,sort_order INT NOT NULL DEFAULT 0,created_at TIMESTAMPTZ NOT NULL DEFAULT now());
CREATE TABLE applications(id BIGSERIAL PRIMARY KEY,reference VARCHAR(30) UNIQUE NOT NULL,user_id BIGINT NOT NULL REFERENCES users(id),service_id BIGINT NOT NULL REFERENCES services(id),status application_status NOT NULL DEFAULT 'draft',form_data JSONB NOT NULL DEFAULT '{}',review_data JSONB NOT NULL DEFAULT '{}',employee_id BIGINT REFERENCES users(id),created_at TIMESTAMPTZ NOT NULL DEFAULT now(),updated_at TIMESTAMPTZ NOT NULL DEFAULT now());
CREATE TABLE documents(id BIGSERIAL PRIMARY KEY,application_id BIGINT NOT NULL REFERENCES applications(id) ON DELETE CASCADE,original_name TEXT NOT NULL,stored_name TEXT NOT NULL,mime_type VARCHAR(100) NOT NULL,size_bytes BIGINT NOT NULL,created_at TIMESTAMPTZ NOT NULL DEFAULT now());
CREATE TABLE application_history(id BIGSERIAL PRIMARY KEY,application_id BIGINT NOT NULL REFERENCES applications(id) ON DELETE CASCADE,status application_status NOT NULL,note TEXT,changed_by BIGINT REFERENCES users(id),created_at TIMESTAMPTZ NOT NULL DEFAULT now());
CREATE TABLE notifications(id BIGSERIAL PRIMARY KEY,user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,title VARCHAR(200) NOT NULL,body TEXT NOT NULL,is_read BOOLEAN NOT NULL DEFAULT false,created_at TIMESTAMPTZ NOT NULL DEFAULT now());
CREATE INDEX idx_applications_user ON applications(user_id);CREATE INDEX idx_applications_status ON applications(status);CREATE INDEX idx_history_application ON application_history(application_id);
INSERT INTO services(slug,title,description,category,duration_label,fee_amount,required_documents,form_schema,sort_order) VALUES
('birth','تسجيل واقعة ولادة','إضافة مولود جديد إلى قيود السجل المدني وإصدار بيان ولادة.','الواقعات المدنية','3 أيام عمل',5000,'["تبليغ الولادة من المشفى","صورة هوية الأب والأم","دفتر العائلة"]','{"icon":"Baby","steps":["بيانات المولود","بيانات الوالدين","الوثائق","المراجعة والإرسال"]}',1),
('civil-record','إصدار بيان قيد فردي','الحصول على بيان قيد مدني إلكتروني مصدّق للاستخدام الرسمي.','الوثائق','يوم عمل',3000,'["صورة الهوية الشخصية"]','{"icon":"FileBadge","steps":["بيانات صاحب القيد","الغرض من البيان","الوثائق","المراجعة والإرسال"]}',2),
('family','إصدار بيان عائلي','طلب بيان عائلي محدث يضم أفراد الأسرة المسجلين.','الوثائق','يومان',4000,'["صورة هوية مقدم الطلب","دفتر العائلة إن وجد"]','{"icon":"Users","steps":["بيانات الأسرة","بيانات مقدم الطلب","الوثائق","المراجعة والإرسال"]}',3),
('marriage','تسجيل واقعة زواج','تثبيت واقعة الزواج وتحديث الحالة الاجتماعية للزوجين.','الواقعات المدنية','5 أيام عمل',7500,'["عقد الزواج المصدّق","صور هويات الزوجين","بيان قيد لكل طرف"]','{"icon":"HeartHandshake","steps":["بيانات الزوجين","بيانات الواقعة","الوثائق","المراجعة والإرسال"]}',4),
('id-card','طلب بطاقة شخصية','طلب إصدار أو تجديد البطاقة الشخصية ومتابعة جاهزيتها.','البطاقات','14 يوم عمل',15000,'["صورة شخصية حديثة","بيان قيد فردي","البطاقة القديمة للتجديد"]','{"icon":"IdCard","steps":["البيانات الشخصية","نوع الطلب","الوثائق","المراجعة والإرسال"]}',5),
('correction','تصحيح بيانات مدنية','تقديم طلب لتصحيح خطأ في الاسم أو التاريخ أو بيانات القيد.','التصحيحات','7 أيام عمل',10000,'["الوثيقة المتضمنة الخطأ","مستند إثبات البيانات الصحيحة"]','{"icon":"ClipboardPen","steps":["البيان المراد تصحيحه","التصحيح المطلوب","الوثائق","المراجعة والإرسال"]}',6),
('verify','التحقق من وثيقة','التحقق من صحة وثيقة صادرة عن بوابة السجل المدني.','التحقق','فوري',0,'[]','{"icon":"SearchCheck","steps":["بيانات مقدم الطلب","رمز الوثيقة","المستند الداعم","المراجعة والإرسال"]}',7),
('death','تسجيل واقعة وفاة','تسجيل واقعة وفاة أصولًا وتحديث قيود الأسرة.','الواقعات المدنية','3 أيام عمل',5000,'["شهادة الوفاة الطبية","هوية المتوفى","هوية مقدم الطلب"]','{"icon":"ScrollText","steps":["بيانات المتوفى","بيانات الواقعة","الوثائق","المراجعة والإرسال"]}',8)
ON CONFLICT (slug) DO UPDATE SET
 title=EXCLUDED.title,description=EXCLUDED.description,category=EXCLUDED.category,
 duration_label=EXCLUDED.duration_label,fee_amount=EXCLUDED.fee_amount,
 required_documents=EXCLUDED.required_documents,form_schema=EXCLUDED.form_schema,
 sort_order=EXCLUDED.sort_order,is_active=true;

-- كلمة المرور للحسابات التجريبية: Demo@123 (bcrypt hash)
INSERT INTO users(full_name,national_id,email,password_hash,role) VALUES
('أحمد محمد الخطيب','02010012345','citizen@demo.sy','$2a$10$etDhbRimCvJff/5XvaadDO4bGSPT4CD0xQw9KXmIV.DcoKJIKaQri','citizen'),
('ليلى حسن',NULL,'employee@demo.sy','$2a$10$etDhbRimCvJff/5XvaadDO4bGSPT4CD0xQw9KXmIV.DcoKJIKaQri','employee'),
('سامر الإدارة',NULL,'admin@demo.sy','$2a$10$etDhbRimCvJff/5XvaadDO4bGSPT4CD0xQw9KXmIV.DcoKJIKaQri','admin');
