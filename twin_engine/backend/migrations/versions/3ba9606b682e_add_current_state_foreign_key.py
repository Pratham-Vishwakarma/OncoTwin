"""add current state foreign key

Revision ID: 3ba9606b682e
Revises: d30afedd0d91
Create Date: 2026-12-18 04:47:57.639592

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '3ba9606b682e'
down_revision: Union[str, Sequence[str], None] = 'd30afedd0d91'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.create_foreign_key(
        None,
        "digital_twin",
        "twin_state",
        ["current_state_id"],
        ["id"],
        ondelete="SET NULL",
    )


def downgrade() -> None:
    op.drop_constraint(
        "digital_twin_current_state_id_fkey",
        "digital_twin",
        type_="foreignkey",
    )
