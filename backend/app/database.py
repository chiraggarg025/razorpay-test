from sqlmodel import SQLModel, create_engine, Session

DATABASE_URL = "sqlite:///./sitebuilder.db"
engine = create_engine(DATABASE_URL, echo=False, connect_args={"check_same_thread": False})


def get_session():
    with Session(engine) as session:
        yield session


def create_db_and_tables():
    SQLModel.metadata.create_all(engine)
