-- HRMS baseline schema: squashed from the pre-2026-12 migration history
-- (old files kept in src/database/migrations-archive). Applied by migration
-- 20261209000000-baseline-schema.js on empty databases only.



CREATE TYPE public."enum_Users_role" AS ENUM (
    'admin',
    'user',
    'super_admin',
    'hr'
);

CREATE TYPE public.enum_hr_role AS ENUM (
    'admin',
    'user',
    'hr'
);

CREATE TYPE public.enum_leave_details_leave_status AS ENUM (
    'APPROVED',
    'REJECTED',
    'PENDING',
    'CANCELLED'
);

CREATE TYPE public.enum_users_role AS ENUM (
    'admin',
    'user',
    'super_admin'
);

CREATE TYPE public.enum_users_status AS ENUM (
    'active',
    'inactive'
);

CREATE TYPE public.enum_users_work_type AS ENUM (
    'ONSITE',
    'REMOTE',
    'HYBRID'
);

CREATE TABLE public.users (
    id integer NOT NULL,
    password character varying(255),
    role public."enum_Users_role" DEFAULT 'user'::public."enum_Users_role" NOT NULL,
    verified boolean,
    employee_id character varying(255),
    first_name character varying(255) NOT NULL,
    last_name character varying(255) NOT NULL,
    permanent_address character varying(255) NOT NULL,
    temporary_address character varying(255),
    country_code integer NOT NULL,
    personal_phone_number character varying(16) NOT NULL,
    enroll_date date NOT NULL,
    personal_email character varying(255) NOT NULL,
    company_email character varying(255) NOT NULL,
    date_of_birth date NOT NULL,
    citizenship_number character varying(30) NOT NULL,
    national_id character varying(30),
    work_type public.enum_users_work_type NOT NULL,
    citizenship_image character varying(255),
    national_id_image character varying(255),
    transcript_image character varying(255),
    course_completion_year character varying(255),
    university_name character varying(255),
    college_name character varying(255),
    course_name character varying(255),
    verification_token character varying(255),
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    status public.enum_users_status DEFAULT 'active'::public.enum_users_status NOT NULL,
    leave_balance integer DEFAULT 15 NOT NULL,
    otp_verified boolean DEFAULT false
);

CREATE SEQUENCE public."Users_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;

ALTER SEQUENCE public."Users_id_seq" OWNED BY public.users.id;

CREATE TABLE public.announcement (
    id integer NOT NULL,
    approver_id integer NOT NULL,
    start_date timestamp with time zone NOT NULL,
    end_date timestamp with time zone NOT NULL,
    title character varying(255) NOT NULL,
    message character varying(255) NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE SEQUENCE public.announcement_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;

ALTER SEQUENCE public.announcement_id_seq OWNED BY public.announcement.id;

CREATE TABLE public.attendence (
    id integer NOT NULL,
    presence character varying(255),
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    attendence_date timestamp with time zone,
    description character varying(255),
    presence_type text,
    user_id integer NOT NULL,
    verified boolean DEFAULT true,
    leave_detail_id integer
);

CREATE SEQUENCE public.attendence_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;

ALTER SEQUENCE public.attendence_id_seq OWNED BY public.attendence.id;

CREATE TABLE public.bank_accounts (
    id integer NOT NULL,
    user_id integer NOT NULL,
    bank_name character varying(255) NOT NULL,
    account_number character varying(255) NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    branch_name character varying(255)
);

CREATE SEQUENCE public.bank_accounts_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;

ALTER SEQUENCE public.bank_accounts_id_seq OWNED BY public.bank_accounts.id;

CREATE TABLE public.calander (
    date_id timestamp with time zone NOT NULL,
    year integer NOT NULL,
    month integer NOT NULL,
    day integer NOT NULL,
    is_holiday boolean,
    is_weekend boolean NOT NULL,
    "createdAt" timestamp with time zone NOT NULL,
    "updatedAt" timestamp with time zone NOT NULL
);

CREATE TABLE public.chat_users (
    id integer NOT NULL,
    hrms_user_id integer NOT NULL,
    tinode_uid character varying(255) NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE SEQUENCE public.chat_users_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;

ALTER SEQUENCE public.chat_users_id_seq OWNED BY public.chat_users.id;

CREATE TABLE public.contact_persons (
    id integer NOT NULL,
    user_id integer NOT NULL,
    contact_name character varying(255) NOT NULL,
    contact_relation character varying(255) NOT NULL,
    contact_phone_number character varying(16) NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    additional_contact_name character varying(255),
    additional_contact_phone_number character varying(255),
    additional_contact_relation character varying(255)
);

CREATE SEQUENCE public.contact_persons_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;

ALTER SEQUENCE public.contact_persons_id_seq OWNED BY public.contact_persons.id;

CREATE TABLE public.event_type (
    id integer NOT NULL,
    name character varying(255),
    color character varying(255) DEFAULT '#0000FF'::character varying NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    can_change boolean
);

CREATE SEQUENCE public.event_type_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;

ALTER SEQUENCE public.event_type_id_seq OWNED BY public.event_type.id;

CREATE TABLE public.holiday (
    id integer NOT NULL,
    holiday_date date NOT NULL,
    year integer,
    month integer,
    day integer,
    description character varying(255),
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    title character varying(255),
    event_type_id integer
);

CREATE SEQUENCE public.holiday_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;

ALTER SEQUENCE public.holiday_id_seq OWNED BY public.holiday.id;

CREATE TABLE public.hr (
    id integer NOT NULL,
    "firstName" character varying(255),
    "lastName" character varying(255),
    password character varying(255),
    email character varying(255),
    "createdAt" timestamp with time zone NOT NULL,
    "updatedAt" timestamp with time zone NOT NULL,
    role public.enum_hr_role DEFAULT 'hr'::public.enum_hr_role NOT NULL
);

CREATE SEQUENCE public.hr_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;

ALTER SEQUENCE public.hr_id_seq OWNED BY public.hr.id;

CREATE TABLE public.leave_details (
    id integer NOT NULL,
    user_id integer NOT NULL,
    start_date timestamp with time zone NOT NULL,
    leave_reason character varying(255),
    leave_status public.enum_leave_details_leave_status,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    approver_id integer NOT NULL,
    end_date timestamp with time zone
);

CREATE SEQUENCE public.leave_details_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;

ALTER SEQUENCE public.leave_details_id_seq OWNED BY public.leave_details.id;

ALTER TABLE ONLY public.announcement ALTER COLUMN id SET DEFAULT nextval('public.announcement_id_seq'::regclass);

ALTER TABLE ONLY public.attendence ALTER COLUMN id SET DEFAULT nextval('public.attendence_id_seq'::regclass);

ALTER TABLE ONLY public.bank_accounts ALTER COLUMN id SET DEFAULT nextval('public.bank_accounts_id_seq'::regclass);

ALTER TABLE ONLY public.chat_users ALTER COLUMN id SET DEFAULT nextval('public.chat_users_id_seq'::regclass);

ALTER TABLE ONLY public.contact_persons ALTER COLUMN id SET DEFAULT nextval('public.contact_persons_id_seq'::regclass);

ALTER TABLE ONLY public.event_type ALTER COLUMN id SET DEFAULT nextval('public.event_type_id_seq'::regclass);

ALTER TABLE ONLY public.holiday ALTER COLUMN id SET DEFAULT nextval('public.holiday_id_seq'::regclass);

ALTER TABLE ONLY public.hr ALTER COLUMN id SET DEFAULT nextval('public.hr_id_seq'::regclass);

ALTER TABLE ONLY public.leave_details ALTER COLUMN id SET DEFAULT nextval('public.leave_details_id_seq'::regclass);

ALTER TABLE ONLY public.users ALTER COLUMN id SET DEFAULT nextval('public."Users_id_seq"'::regclass);

ALTER TABLE ONLY public.users
    ADD CONSTRAINT "Users_pkey" PRIMARY KEY (id);

ALTER TABLE ONLY public.announcement
    ADD CONSTRAINT announcement_pkey PRIMARY KEY (id);

ALTER TABLE ONLY public.attendence
    ADD CONSTRAINT attendence_pkey PRIMARY KEY (id);

ALTER TABLE ONLY public.bank_accounts
    ADD CONSTRAINT bank_accounts_pkey PRIMARY KEY (id);

ALTER TABLE ONLY public.calander
    ADD CONSTRAINT calander_pkey PRIMARY KEY (date_id);

ALTER TABLE ONLY public.chat_users
    ADD CONSTRAINT chat_users_pkey PRIMARY KEY (id);

ALTER TABLE ONLY public.chat_users
    ADD CONSTRAINT chat_users_tinode_uid_key UNIQUE (tinode_uid);

ALTER TABLE ONLY public.contact_persons
    ADD CONSTRAINT contact_persons_pkey PRIMARY KEY (id);

ALTER TABLE ONLY public.event_type
    ADD CONSTRAINT event_type_pkey PRIMARY KEY (id);

ALTER TABLE ONLY public.holiday
    ADD CONSTRAINT holiday_pkey PRIMARY KEY (id);

ALTER TABLE ONLY public.hr
    ADD CONSTRAINT hr_pkey PRIMARY KEY (id);

ALTER TABLE ONLY public.leave_details
    ADD CONSTRAINT leave_details_pkey PRIMARY KEY (id);

ALTER TABLE ONLY public.attendence
    ADD CONSTRAINT unique_user_attendence_date UNIQUE (user_id, attendence_date);

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_citizenship_number_key UNIQUE (citizenship_number);

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_company_email_key UNIQUE (company_email);

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_employee_id_key UNIQUE (employee_id);

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_national_id_key UNIQUE (national_id);

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_phone_no_key UNIQUE (personal_phone_number);

ALTER TABLE ONLY public.announcement
    ADD CONSTRAINT announcement_approver_id_fkey FOREIGN KEY (approver_id) REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE CASCADE;

ALTER TABLE ONLY public.attendence
    ADD CONSTRAINT "attendence_userId_fkey" FOREIGN KEY (user_id) REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE CASCADE;

ALTER TABLE ONLY public.bank_accounts
    ADD CONSTRAINT bank_accounts_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE CASCADE;

ALTER TABLE ONLY public.chat_users
    ADD CONSTRAINT chat_users_hrms_user_id_fkey FOREIGN KEY (hrms_user_id) REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE CASCADE;

ALTER TABLE ONLY public.contact_persons
    ADD CONSTRAINT contact_persons_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE CASCADE;

ALTER TABLE ONLY public.holiday
    ADD CONSTRAINT holiday_event_type_id_fkey FOREIGN KEY (event_type_id) REFERENCES public.event_type(id) ON UPDATE CASCADE ON DELETE CASCADE;

ALTER TABLE ONLY public.leave_details
    ADD CONSTRAINT leave_details_approver_id_fkey FOREIGN KEY (approver_id) REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE CASCADE;

ALTER TABLE ONLY public.leave_details
    ADD CONSTRAINT leave_details_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE CASCADE;


